<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PackagePrice;
use Illuminate\Http\Request;

class PackagePriceController extends Controller
{
    

    public function index ()
    {
        $packagePrices = PackagePrice::all();
        return inertia('Admin/PackagePrice/Index',compact('packagePrices'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:package_prices,name'],
            'price' => ['required', 'integer', 'min:0'],
            'duration_months' => ['required', 'integer', 'min:1', 'max:12'],
            'description' => ['required', 'string'],
        ]);

        PackagePrice::create($data);
        return redirect()->back()->with('success','Package price created successfully');
    }

    public function destroy(PackagePrice $packagePrice)
    {
        if ($packagePrice->subscriptions()->exists() || $packagePrice->invoices()->exists()) {
            $packagePrice->update(['is_active' => false]);

            return redirect()->back()->with(
                'success',
                'Package deactivated because it has billing history.'
            );
        }

        $packagePrice->delete();
        return redirect()->back()->with('success','Package price deleted successfully');
    }
}
