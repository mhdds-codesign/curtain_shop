<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Curtain;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CurtainController extends Controller
{
    /**
     * Display a listing of curtains with filtering, search, and sorting.
     */
    public function index(Request $request)
    {
        $query = Curtain::query();

        // Filter by Category / Type
        if ($request->filled('category') && $request->category !== 'همه') {
            $query->where('Type', 'LIKE', '%' . $request->category . '%');
        }

        // Search in Title, Type, Color, Material, Description
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('Title', 'LIKE', "%{$search}%")
                  ->orWhere('Type', 'LIKE', "%{$search}%")
                  ->orWhere('Color', 'LIKE', "%{$search}%")
                  ->orWhere('Material', 'LIKE', "%{$search}%")
                  ->orWhere('Description', 'LIKE', "%{$search}%");
            });
        }

        // Sorting
        $sort = $request->get('sort', 'default');
        switch ($sort) {
            case 'price_asc':
                $query->orderBy('Price', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('Price', 'desc');
                break;
            case 'rating':
                $query->orderBy('Rating', 'desc');
                break;
            case 'newest':
            default:
                $query->orderBy('CurtainID', 'asc');
                break;
        }

        $curtains = $query->get();

        return response()->json([
            'status' => 'success',
            'count' => $curtains->count(),
            'data' => $curtains
        ]);
    }

    /**
     * Display the specified curtain with related recommendations.
     */
    public function show($id)
    {
        $curtain = Curtain::find($id);

        if (!$curtain) {
            return response()->json([
                'status' => 'error',
                'message' => 'محصول پرده مورد نظر یافت نشد.'
            ], 404);
        }

        // Related Curtains in same or similar category
        $related = Curtain::where('CurtainID', '!=', $id)
            ->where('Type', 'LIKE', '%' . $curtain->Type . '%')
            ->limit(4)
            ->get();

        if ($related->isEmpty()) {
            $related = Curtain::where('CurtainID', '!=', $id)->limit(4)->get();
        }

        return response()->json([
            'status' => 'success',
            'data' => $curtain,
            'related' => $related
        ]);
    }

    /**
     * Store a newly created curtain (Admin).
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'Title' => 'required|string|max:150',
            'Type' => 'required|string|max:50',
            'Color' => 'required|string|max:50',
            'Material' => 'required|string|max:100',
            'Dimensions' => 'nullable|string|max:100',
            'Price' => 'required|numeric|min:0',
            'OldPrice' => 'nullable|numeric|min:0',
            'Discount' => 'nullable|string|max:50',
            'Image' => 'nullable|string|max:255',
            'Description' => 'nullable|string',
            'Features' => 'nullable|array',
            'Specs' => 'nullable|array',
            'Rating' => 'nullable|numeric|between:1,5',
            'InStock' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $maxId = Curtain::max('CurtainID') ?? 100;
        $data = $validator->validated();
        $data['CurtainID'] = $maxId + 1;
        $data['Rating'] = $data['Rating'] ?? 5.0;
        $data['InStock'] = $data['InStock'] ?? true;
        $data['Image'] = $data['Image'] ?? './images/curtains/curtain-101.jpg';

        $curtain = Curtain::create($data);

        return response()->json([
            'status' => 'success',
            'message' => 'محصول پرده با موفقیت افزوده شد.',
            'data' => $curtain
        ], 201);
    }

    /**
     * Update the specified curtain (Admin).
     */
    public function update(Request $request, $id)
    {
        $curtain = Curtain::find($id);

        if (!$curtain) {
            return response()->json([
                'status' => 'error',
                'message' => 'محصول پرده مورد نظر یافت نشد.'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'Title' => 'sometimes|string|max:150',
            'Type' => 'sometimes|string|max:50',
            'Color' => 'sometimes|string|max:50',
            'Material' => 'sometimes|string|max:100',
            'Dimensions' => 'nullable|string|max:100',
            'Price' => 'sometimes|numeric|min:0',
            'OldPrice' => 'nullable|numeric|min:0',
            'Discount' => 'nullable|string|max:50',
            'Image' => 'nullable|string|max:255',
            'Description' => 'nullable|string',
            'Features' => 'nullable|array',
            'Specs' => 'nullable|array',
            'Rating' => 'nullable|numeric|between:1,5',
            'InStock' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $curtain->update($validator->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'مشخصات پرده با موفقیت به‌روزرسانی شد.',
            'data' => $curtain
        ]);
    }

    /**
     * Remove the specified curtain (Admin).
     */
    public function destroy($id)
    {
        $curtain = Curtain::find($id);

        if (!$curtain) {
            return response()->json([
                'status' => 'error',
                'message' => 'محصول پرده پیدا نشد.'
            ], 404);
        }

        $curtain->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'محصول پرده با موفقیت حذف شد.'
        ]);
    }

    /**
     * Interactive Curtain Fabric Meterage & Price Calculation Engine.
     */
    public function calculatePrice(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'curtain_id' => 'required|exists:curtain,CurtainID',
            'width' => 'required|numeric|min:0.5|max:20',    // meters
            'height' => 'required|numeric|min:0.5|max:10',   // meters
            'pleat_ratio' => 'required|numeric|in:1.5,2.0,2.5,3.0',
            'include_lining' => 'nullable|boolean',
            'include_installation' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $curtain = Curtain::findOrFail($request->curtain_id);
        $width = (float) $request->width;
        $height = (float) $request->height;
        $pleatRatio = (float) $request->pleat_ratio;
        $includeLining = (bool) $request->get('include_lining', false);
        $includeInstallation = (bool) $request->get('include_installation', false);

        // Fabric calculation:
        // For Zebra / Roller blinds: square meters (width * height)
        // For Fabric / Velvet / Sheer: width * pleatRatio (running meters at standard height roll 2.8m - 3.0m)
        $isZebra = mb_strpos($curtain->Type, 'زبرا') !== false || mb_strpos($curtain->Type, 'کرکره') !== false;

        if ($isZebra) {
            $billableUnits = round($width * $height, 2);
            $unitLabel = 'مترمربع';
            $fabricCost = $billableUnits * $curtain->Price;
        } else {
            $billableUnits = round($width * $pleatRatio, 2);
            $unitLabel = 'متر پارچه مصرفی';
            $fabricCost = $billableUnits * $curtain->Price;
        }

        // Sewing & tailored finishing cost
        $sewingRate = $isZebra ? 50000 : 85000; // per meter
        $sewingCost = (int) round($billableUnits * $sewingRate);

        // Optional lining (آستری)
        $liningCost = $includeLining ? (int) round($width * 250000) : 0;

        // Optional professional laser installation (نصب تخصصی)
        $installationCost = $includeInstallation ? 350000 : 0;

        // Subtotal and promotional discount (e.g. 10%)
        $subtotal = $fabricCost + $sewingCost + $liningCost + $installationCost;
        $discountAmount = 0;
        if (!empty($curtain->Discount)) {
            $discountAmount = (int) round($subtotal * 0.10);
        }
        $finalPrice = $subtotal - $discountAmount;

        return response()->json([
            'status' => 'success',
            'data' => [
                'curtain_title' => $curtain->Title,
                'width_meters' => $width,
                'height_meters' => $height,
                'pleat_ratio' => $pleatRatio,
                'billable_units' => $billableUnits,
                'unit_label' => $unitLabel,
                'unit_price' => $curtain->Price,
                'fabric_cost' => (int) $fabricCost,
                'sewing_cost' => $sewingCost,
                'lining_cost' => $liningCost,
                'installation_cost' => $installationCost,
                'subtotal' => (int) $subtotal,
                'discount_amount' => $discountAmount,
                'final_price' => (int) $finalPrice,
                'currency' => 'تومان'
            ]
        ]);
    }
}
