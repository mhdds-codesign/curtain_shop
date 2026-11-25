<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Curtain extends Model
{
    use HasFactory;

    protected $table = 'curtain';
    protected $primaryKey = 'CurtainID';
    public $timestamps = false;

    protected $fillable = [
        'CurtainID',
        'Title',
        'Type',
        'Color',
        'ColorHex',
        'Material',
        'Dimensions',
        'Price',
        'OldPrice',
        'Discount',
        'Image',
        'Gallery',
        'Description',
        'Features',
        'Specs',
        'Rating',
        'ReviewsCount',
        'InStock',
    ];

    protected $casts = [
        'Price' => 'integer',
        'OldPrice' => 'integer',
        'Rating' => 'float',
        'ReviewsCount' => 'integer',
        'InStock' => 'boolean',
        'Gallery' => 'array',
        'Features' => 'array',
        'Specs' => 'array',
    ];

    /**
     * Relationship: An order can have many curtains
     */
    public function orders()
    {
        return $this->belongsToMany(Order::class, 'order_curtain', 'CurtainID', 'OrderID');
    }

    /**
     * Scope for category / type filter
     */
    public function scopeCategory($query, $category)
    {
        if ($category && $category !== 'همه') {
            return $query->where('Type', 'LIKE', "%{$category}%");
        }
        return $query;
    }

    /**
     * Scope for search
     */
    public function scopeSearch($query, $keyword)
    {
        if ($keyword) {
            return $query->where(function ($q) use ($keyword) {
                $q->where('Title', 'LIKE', "%{$keyword}%")
                  ->orWhere('Type', 'LIKE', "%{$keyword}%")
                  ->orWhere('Color', 'LIKE', "%{$keyword}%")
                  ->orWhere('Material', 'LIKE', "%{$keyword}%")
                  ->orWhere('Description', 'LIKE', "%{$keyword}%");
            });
        }
        return $query;
    }
}
