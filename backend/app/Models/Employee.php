<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasFactory;

    protected $table = 'employee';
    protected $primaryKey = 'EmployeeID';
    public $timestamps = false;

    protected $fillable = [
        'EmployeeID',
        'Role',
        'Salary',
    ];

    public function person()
    {
        return $this->belongsTo(Person::class, 'EmployeeID', 'PersonID');
    }

    public function orders()
    {
        return $this->hasMany(Order::class, 'EmployeeID', 'EmployeeID');
    }
}
