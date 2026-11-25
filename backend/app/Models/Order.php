<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $table = 'order';
    protected $primaryKey = 'OrderID';
    public $timestamps = false;

    protected $fillable = [
        'OrderID',
        'CustomerID',
        'EmployeeID',
        'PeymentID',
        'OrderDate',
        'Status',
    ];

    protected $casts = [
        'OrderDate' => 'date',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'CustomerID', 'CustomerID');
    }

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'EmployeeID', 'EmployeeID');
    }

    public function payment()
    {
        return $this->belongsTo(Payment::class, 'PeymentID', 'PeymentID');
    }

    public function curtains()
    {
        return $this->belongsToMany(Curtain::class, 'order_curtain', 'OrderID', 'CurtainID');
    }
}
