<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
class ProductController extends Controller
{
    /**
     * GET /products
     * Get all products
     */
    public function list()
    {
        $products = Product::all();

        return response()->json([
            'success' => true,
            'data' => $products
        ], 200);
    }

    /**
     * POST /products
     * Store new product
     */
    public function store(Request $request)
    {
    // Validate request
    $validator = Validator::make($request->all(), [
        'name'   => 'required|string|max:255',
        'price'  => 'required|numeric',
        'qty'    => 'required|integer',
        'status' => 'in:0,1',
        'image'  => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
        ]);

    // If validation fails
    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Validation failed',
            'errors'  => $validator->errors()
        ], 422);
    }
        // Handle image upload
        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }
        // Create product
        $product = Product::create([
            'name'   => $request->name,
            'price'  => $request->price,
            'qty'    => $request->qty,
            'status' => $request->status ?? 1,
            'image'  => $imagePath
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'data'    => $product
        ], 201);
    }

    /**
     * GET /products/{id}
     * Show single product
     */
    public function show(string $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $product
        ], 200);
    }

    /**
     * PUT/PATCH /products/{id}
     * Update product
     */
    public function update(Request $request, string $id)
    {
        // Find product
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        // Validate request
        $validator = Validator::make($request->all(), [
            'name'  => 'required|string|max:255',
            'price' => 'required|numeric',
            'qty'   => 'required|integer',
            'status'=> 'required|in:0,1'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors'  => $validator->errors()
            ], 422);
        }

        // Update product
        $product->update([
            // img not yet touch
            'name'   => $request->name,
            'price'  => $request->price,
            'qty'    => $request->qty, 
            'status' => $request->status
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data'    => $product
        ], 200);
    }
    /**
     * DELETE /products/{id}
     * Delete product
     */
    public function destroy(string $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully',
            'Deleted' => $product
        ], 200);
    }
}
