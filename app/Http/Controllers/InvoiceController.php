<?php

namespace App\Http\Controllers;

use App\Http\Services\InvoiceService;
use App\Models\Invoice;
use App\Models\PackagePrice;
use App\Models\PaymentMethod;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class InvoiceController extends Controller
{

    private $invoiceService;
    public function __construct(InvoiceService $invoiceService)
    {
        $this->invoiceService = $invoiceService;
    }

    public function index(Request $request): \Inertia\Response
    {
        $this->invoiceService->setUser(Auth::user());
        $invoices = $this->invoiceService->getInvoices();
        return inertia('Invoice/Index', compact('invoices'));
    }

    /**
     * Show the Invoice Detail.
     */

    public function show(Invoice $invoice): \Inertia\Response
    {
        $this->authorize('view', $invoice);
        $invoice->load('packagePrice');
        $paymentMethods = Cache::rememberForever('paymentMethods', fn () => PaymentMethod::all());
        return inertia('Invoice/Show', compact('invoice', 'paymentMethods'));
    }


    /**
     * Store a new invoice.
     */
    public function store(Request $request): \Illuminate\Http\RedirectResponse
    {
        $data = $request->validate([
            'plan' => ['required', 'integer', 'exists:package_prices,id'],
        ]);
        $this->invoiceService->setUser($request->user());

        if ($this->invoiceService->checkIsExistsUnpaidInvoice()) {
            return back()->with('error', 'Anda masih memiliki tagihan yang belum dibayar');
        }

        $selectedPlan = PackagePrice::query()
            ->where('is_active', true)
            ->findOrFail($data['plan']);
        $invoice = $this->invoiceService->createInvoice($selectedPlan);

        return redirect()->route('invoice.show', $invoice)->with('success', 'Invoice created successfully');
    }

    public function destroy(Invoice $invoice)
    {
        $this->authorize('delete', $invoice);
        $invoice->delete();
        return redirect()->route('invoices')->with('success', 'Invoice deleted successfully');
    }
}
