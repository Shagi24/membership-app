import React from "react";

function MemberList({ employees, editEmployee, deleteEmployee }) {

    return (
        <div className="card mt-4">
            <div className="card-header bg-dark text-white">
                <h4>Employee List</h4>
            </div>
            <div className="card-body">
                {
                    employees.length === 0 ?

                        (
                            <div className="alert alert-warning text-center">
                                No employees found.
                            </div>
                        )
                        :
                        (
                            <table className="table table-bordered table-hover table-striped">
                                <thead className="table-primary">
                                    <tr>
                                        <th>Member ID</th>
                                        <th>Full Name</th>
                                        <th>NIC</th>
                                        <th>Gender</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Regitration Date</th>
                                        <th>Member Type</th>
                                        
                                        <th width="180">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        employees.map((employee) => (

                                            <tr key={employee._id}>
                                                <td>{employee.MEMBER_ID}</td>
                                                <td>{employee.FULL_NAME}</td>
                                                <td>{employee.NIC}</td>
                                                <td>{employee.GENDER}</td>
                                                <td>{employee.EMAIL}</td>
                                                <td>{employee.PHONE_NO}</td>
                                                <td>{employee.REGISTRATION_DATE}</td>
                                                <td>{employee.MEMBER_TYPE}</td>
                                                
                                                <td>

                                                    <button
                                                        className="btn btn-warning btn-sm me-2"
                                                        onClick={() => editEmployee(employee)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => deleteEmployee(employee._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        )
                }
            </div>
        </div>
    );
}
export default MemberList;