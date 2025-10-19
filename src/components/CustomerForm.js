import React, { useState, useEffect } from 'react';
import './CustomerForm.css';

const CustomerForm = ({ fetchCustomers, editingCustomer, setEditingCustomer }) => {
  const [customerId, setCustomerId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [age, setAge] = useState('');
  const [membershipType, setMembershipType] = useState('');

  useEffect(() => {
    if (editingCustomer) {
      setCustomerId(editingCustomer.customerId);
      setCustomerName(editingCustomer.customerName);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
      setAddress(editingCustomer.address);
      setAge(editingCustomer.age);
      setMembershipType(editingCustomer.membershipType);
    } else {
      setCustomerId('');
      setCustomerName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setAge('');
      setMembershipType('');
    }
  }, [editingCustomer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const customer = { customerId, customerName, email, phone, address, age, membershipType };

    try {
      if (editingCustomer) {
        await fetch(`/api/customers/${customerId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      } else {
        await fetch('/api/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      }

      fetchCustomers();
      setEditingCustomer(null);
      setCustomerId('');
      setCustomerName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setAge('');
      setMembershipType('');
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Customer ID"
          required
          disabled={!!editingCustomer}
        />
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          required
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age"
        />
        <input
          type="text"
          value={membershipType}
          onChange={(e) => setMembershipType(e.target.value)}
          placeholder="Membership Type"
        />
        <button type="submit">{editingCustomer ? 'Update Customer' : 'Add Customer'}</button>
      </form>
    </div>
  );
};

export default CustomerForm;
