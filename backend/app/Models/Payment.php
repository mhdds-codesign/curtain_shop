<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $table = 'peyment';
    protected $primaryKey = 'PeymentID';
    public $timestamps = false;

    protected $fillable = [
        'PeymentID',
        'Type',
        'Amount',
        'Description',
    ];

    protected $casts = [
        'Amount' => 'integer',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class, 'PeymentID', 'PeymentID');
    }
}
