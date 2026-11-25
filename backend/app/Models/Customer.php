<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasFactory;

    protected $table = 'customer';
    protected $primaryKey = 'CustomerID';
    public $timestamps = false;

    protected $fillable = [
        'CustomerID',
        'Address',
        'JoinDate',
    ];

    protected $casts = [
        'JoinDate' => 'date',
    ];

    public function person()
    {
        return $this->belongsTo(Person::class, 'CustomerID', 'PersonID');
    }

    public function orders()
    {
        return $this->hasMany(Order::class, 'CustomerID', 'CustomerID');
    }
}
