import { useEffect, useState } from "react";
import {
    getAllTenants,
    searchTenantsByLastName,
    createTenant,
    updateTenant,
    deleteTenant,

} from "../services/tenantService";
import { readError } from "../api/api";

const emptyForm = { firstName: "", lastName: "", nationalId: "", phone: ""};

function TenantPage() {
    const [tenants, setTenants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [searchText, setSearchText] = useState("");

    function showMessage(text,error) {
        setMessage(text);
        setIsError(error);

    }

    function loadAllTenants() {
        getAllTenants()
        .then((response) => {
            setTenants(response.data);
            setLoading(false);
        })
        .catch((error) => {
            showMessage(readError(error), true);
            setLoading(false);
        });
       }

  useEffect(() => {
    loadAllTenants();
}, []);

function handleChange(e) {
    setForm({...form, [e.target.name]: e.target.value });
}
 function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
 }
 function handleSubmit(e) {
    e.preventDefault();
    const request = editingId
    ? updateTenant(editingId, form)
    : createTenant(form);

    request
    .then(( response) => {
        showMessage(response.data, false);
        resetForm();
        setSearchText("")
        loadAllTenants();

    })
    .catch((error) => showMessage(readError(error), true));

 }
 function handleEdit(tenant) {
    setForm({
        firstName: tenant.firstName,
        lastName: tenant.lastName,
        nationalId: tenant.nationalId,
        phone: tenant.phone,
    });
    setEditingId(tenant.id);
 }

 function handleDelete(id) {
    if (!window.confirm("Delete this tenant?")) {
        return ;
    }
    deleteTenant(id)
    .then((response) => {
        showMessage(response.data, false);
        setSearchText("");
        loadAllTenants();
    })
    .catch((error) => showMessage(readError(error),true));
}
function handleSearch() {
    searchTenantsByLastName(searchText)
    .then((response) => setTenants(response.data))
    .catch((error) => showMessage(readError(error),true));
}

    function handleShowAll() {
        setSearchText("");
        loadAllTenants();
    }

    return(
        <div>
            <h2>Tenants</h2>
            {message && (
                <p className={isError ? "message-error" : "message-ok"}>{message}</p>

            )}

            <form onSubmit={ handleSubmit}>
                <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={form.firstName}
                onChange={handleChange}
                required
                />
                <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={form.lastName}
                onChange={handleChange}
                required

                />

                <input
                type="text"
                name="nationalId"
                placeholder="National ID"
                value={form.nationalId}
                onChange={handleChange}
                required
                />
                <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
                />
                <button type="submit">{editingId ? "Update" : "Save"}</button>
                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                        </button>
                )}
                </form>

                <p>
                    <input
                    type="text"
                    placeholder="Search by lastName"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    />
                    <button onClick={handleSearch}>Search</button>
                    <button onClick={handleShowAll}>Show all</button>
                    </p>
                    {loading ? (
                        <p>Loading...</p>
                    ) : tenants.length === 0 ? (
                        <p> No tenant found </p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>First name</th>
                                    <th>Last name</th>
                                    <th>National ID</th>
                                    <th>Phone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tenants.map((tenant) => (
                                    <tr key={tenant.id}>
                                        <td>{tenant.firstName}</td>
                                        <td>{tenant.lastName}</td>
                                        <td>{tenant.nationalId}</td>
                                        <td>{tenant.phone}</td>
                                        <td>
                                            <button onClick={() =>handleEdit(tenant)}>Edit</button>
                                            <button onClick={() => handleDelete(tenant.id)}>Delete</button>
                                            </td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    )}
                                  </div>
                                );
                              }



export default TenantPage;