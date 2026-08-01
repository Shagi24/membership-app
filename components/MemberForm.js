import React, { useState, useEffect } from "react";

function MemberForm({ selectedEmployee, saveEmployee }) {

    // Initial form values
    const initialState = {
        MEMBER_ID: "",
        FULL_NAME: "",
        NIC: "",
        GENDER: "",
        DATE_OF_BIRTH: "",
        EMAIL: "",
        PHONE_NO: "",
        ADDRESS: "",
        MEMBER_TYPE: "",
        REGISTRATION_DATE: ""
    };

    const [employee, setEmployee] = useState(initialState);

    // Populate the form when editing an employee
    useEffect(() => {

        if (selectedEmployee) {
            setEmployee(selectedEmployee);
        } else {
            setEmployee(initialState);
        }

    }, [selectedEmployee]);

    // Update state when the user types
    const handleChange = (event) => {
        const { name, value } = event.target;
        setEmployee((previousEmployee) => ({
            ...previousEmployee,
            [name]: value
        }));
    };

    // Save the employee
    const handleSubmit = (event) => {
        event.preventDefault();
        saveEmployee(employee);
        // Clear the form after saving
        setEmployee(initialState);
    };

    return (

        <div className="card mb-4">
            <div className="card-header bg-primary text-white">
                <h4>
                    {employee._id ? "Update Employee" : "Add New Employee"}
                </h4>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label>Member ID</label>
                            <input
                                type="number"
                                className="form-control"
                                name="MEMBER_ID"
                                value={employee.MEMBER_ID}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label>Full Name</label>
                            <input
                                type="text"
                                className="form-control"
                                name="FULL_NAME"
                                value={employee.FULL_NAME}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="EMAIL"
                                value={employee.EMAIL}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                className="form-control"
                                name="PHONE_NO"
                                value={employee.PHONE_NO}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label>Registration Date</label>
                            <input
                                type="date"
                                className="form-control"
                                name="REGISTRATION_DATE"
                                value={employee.REGISTRATION_DATE}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>NIC</label>
                            <input
                                type="text"
                                className="form-control"
                                name="NIC"
                                value={employee.NIC}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Gender</label>
                            <select
                                className="form-select"
                                name="GENDER"
                                value={employee.GENDER}
                                onChange={handleChange}
                            >
                                <option value="">-- Select Gender --</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                    </div>
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                className="form-control"
                                name="DATE_OF_BIRTH"
                                value={employee.DATE_OF_BIRTH}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>Address</label>
                            <input
                                type="text"
                                className="form-control"
                                name="ADDRESS"
                                value={employee.ADDRESS}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Member Type</label>
                            <select
                                className="form-select"
                                name="MEMBER_TYPE"
                                value={employee.MEMBER_TYPE}
                                onChange={handleChange}
                            >
                                <option value="">-- Select Member Type --</option>
                                <option value="Regular">Regular</option>
                                <option value="Premium">Premium</option>
                                <option value="VIP">VIP</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-success me-2">
                        {employee._id ? "Update Employee" : "Save Employee"}
                    </button>

                    <button type="button" className="btn btn-secondary" onClick={() => setEmployee(initialState)}>
                        Clear
                    </button>
                </form>
            </div>
        </div>
    );
}

export default MemberForm;