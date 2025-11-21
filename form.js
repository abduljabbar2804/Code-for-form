import React, {useState} from "react";
function App() {
    const [form, setForm] = useState({firstname: " ", lastname: " ", email: " "} );
    const [rows, setRows] = useState([]);
    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.email.match (/ .+@.+..+/)) return;
        const found = rows.find(r => r.email === form.email);
        if (found){
            setRows(rows.map(r => r.email === form.email ? { ...r, submissions : r.submissions + 1} : r ));
        }
        else{
            setRows([...rows, { ...form, submissions : 1 }]);
        }
        setForm ({ firstname: '', lastname:'', email:''});
    };
    return (
        <div>
        <form onSubmit={handleSubmit}>
            <input type="text"
                name="firstname"
                value={form.firstname}
                onChange={handleChange}/>
            <input type= "text" name="lastname"
                value={form.lastname}
                onChange={handleChange}/>
            <input type="text" name="email" 
                value={form.email} onChange={handleChange}/>
            <button type ="Submit">Submit</button>
        </form>

            <table border ="1">
                <thead>
                <tr>
                <th> Firstname</th>
                <th> lastname:</th>
                <th>email</th>
                <th> submissions count</th>
                </tr>
                </thead>
            <tbody>
                {rows.map((r) => (
            <tr key={r.email}>
            <td> {r.firstname}</td>
            <td> {r.lastname}</td>
            <td>{r.email}</td>
            <td> {r.submissions}</td>
            </tr>
            ))}</tbody>
            </table>
            
        </div>
    );
}
export default App;
