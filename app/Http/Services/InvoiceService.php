<?php

namespace App\Http\Services;

use App\Models\PackagePrice;
use App\Models\Invoice;
use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;

class InvoiceService
{


    private User $user;

    public function setUser(User $user): void
    {
        $this->user = $user;
    }

    public function checkIsExistsUnpaidInvoice(): bool
    {
        return $this->user->invoices()->where('status', 'unpaid')->exists();
    }

    /**
     * create random invoice number
     */
    public function generateInvoiceNumber(): string
    {
        return 'INV-'.now()->format('Ymd').'-'.Str::upper(Str::random(12));
    }

    /**
     * all invoice
     */
    public function getInvoices(): LengthAwarePaginator
    {
        return $this->user->invoices()->with('packagePrice')->latest()->paginate(10);
    }

    /**
     * Create a new invoice.
     */

    public function createInvoice(PackagePrice $packagePrice): Invoice
    {
        $invoice = $this->user->invoices()->create([
            'user_id' => $this->user->id,
            'invoice_number' => $this->generateInvoiceNumber(),
            'package_price_id' => $packagePrice->id,
            'package_name' => $packagePrice->name,
            'total' => $packagePrice->price,
            'currency' => $packagePrice->currency,
            'status' => 'unpaid',
            'expired_at' => now()->addDays(1),

        ]);

        return $invoice;
    }
}
