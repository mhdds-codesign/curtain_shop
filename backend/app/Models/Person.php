<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Person extends Model
{
    use HasFactory;

    protected $table = 'person';
    protected $primaryKey = 'PersonID';
    public $timestamps = false;

    protected $fillable = [
        'PersonID',
        'FirstName',
        'LastName',
        'PhoneNumber',
        'Email',
    ];

    /**
     * Get full name attribute
     */
    public function getFullNameAttribute()
    {
        return trim("{$this->FirstName} {$this->LastName}");
    }

    public function customer()
    {
        return $this->hasOne(Customer::class, 'CustomerID', 'PersonID');
    }

    public function employee()
    {
        return $this->hasOne(Employee::class, 'EmployeeID', 'PersonID');
    }
}
