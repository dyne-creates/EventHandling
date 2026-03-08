import React, { useState } from "react";
import './EventHandling.css'

export default function EventHandling() {
    const [studentList, setStudentList] = useState<any[]>([])
    const [student, setStudent] = useState({
        name: "",
        course: "",
        address: "",
        gender: "",
        contactNumber: "",
        email: ""
    });

    const handlingInputChange = (e: React.SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget;
        const { name, value } = target;

        setStudent((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const handlingButton = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        // alert(
        //     `Student Name: ${student.name}\n
        //     Student Course: ${student.course}\n
        //     Student Address: ${student.address}`
        // );

        alert("Student Successfully Enrolled...");

        setStudentList((list) => [...list, student])

        setStudent({ name: "", course: "", address: "", gender: "", contactNumber: "", email: "" })
    }


    return (
        <div className="container">
            <form onSubmit={handlingButton}>
                <header>
                    <h1 className="title">Student Enrollment System</h1>
                </header>
                <div className="form-container">
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="name">Full Name:</label>
                        </div>
                        <div className="input">
                            <input type="text"
                            name="name"
                            id="name"
                            value={student.name}
                            onChange={handlingInputChange} />
                        </div>                   
                    </div>
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="course">Course:</label>
                        </div>
                        <div className="input">
                            <input type="text"
                            name="course"
                            id="course"
                            value={student.course}
                            onChange={handlingInputChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="address">Address:</label>
                        </div>
                        <div className="input">
                            <input type="text"
                            name="address"
                            id="address"
                            value={student.address}
                            onChange={handlingInputChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="gender">Gender:</label>
                        </div>
                        <div className="input">
                            <input type="text"
                            name="gender"
                            id="gender"
                            value={student.gender}
                            onChange={handlingInputChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="contactNumber">Contact Number:</label>
                        </div>
                        <div className="input">
                            <input type="number"
                            name="contactNumber"
                            id="contactNumber"
                            value={student.contactNumber}
                            onChange={handlingInputChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="label">
                            <label htmlFor="email">Email Address:</label>
                        </div>
                        <div className="input">
                            <input type="email"
                            name="email"
                            id="email"
                            value={student.email}
                            onChange={handlingInputChange} />
                        </div>
                    </div>
                    <div className="button-container">
                        <button className="enroll-btn">Enroll Student</button>
                    </div>
                </div>
            </form>
            
            <section>
                <h3>List of Enrolled Students</h3>
            </section>
            
            <table>
                <tr>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Address</th>
                    <th>Gender</th>
                    <th>Contact Number</th>
                    <th>Email</th>
                </tr>
                {studentList.map((stud, index) => (
                    <tr key={index}>
                        <td>{stud.name}</td>
                        <td>{stud.course}</td>
                        <td>{stud.address}</td>
                        <td>{stud.gender}</td>
                        <td>{stud.contactNumber}</td>
                        <td>{stud.email}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

