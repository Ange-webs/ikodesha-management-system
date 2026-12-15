import { useEffect, useState } from 'react';
import {
getAllPropertyTypes,
createPropertyType,
deletePropertyType,
updatePropertyType,
} from "../services/propertyTypeService";
import { readError } from "../api/api";

function PropertyTypePage() {
const [propertyTypes, setPropertyTypes] = useState([]);
const [loading, setLoading] = useState(true);
const [message, setMessage] = useState("");
const [error, setError] = useState("false");
const [name, setName] = useState("");
const [editngId, setEditingId] = useState(null);
function showMessage(text,error) {
    setMessage(text);
    setError(error);
}
function loadPropertyTypes() {
    getAllPropertyTypes()
    .then((response) => {
        setPropertyTypes(response.data);
        setLoading(false);
    })
    .catch((error) => {
        showMessage(readError(error),true);
        setLoading(false);
    });
}

useEffect(() => {
    loadPropertyTypes();
}, []);

function handleSubmit(e) {
    e.preventDefault();
    const request = setEditingId
        ? updatePropertyType(editngId, { name })
        : createPropertyType({ name });
    request
    .then(() => {
        showMessage(response.data.message,false);
        setName("");
        setEditingId(null);
        loadPropertyTypes();
    })
    .catch((error)=> showMessage(readError(error), true));
}

function handleEdit(propertyType) {
    setName(propertyType.name);
    setEditingId(propertyType.id);
}

function handleCancel() {
    setName("");
    setEditingId(null);
}
function handleDelete(id) {
    if (!window.confirm("Delete this property type?")) {
        return;
    }
    deletePropertyType(id)
    .then(() => {
        showMessage(response.data.message,false);
        loadPropertyTypes();
    })
    .catch((error) => showMessage(readError(error), true));
}
return (
    <div>
        <h2>Property Types</h2>
        {message && (
            <p className={isError ? "message-error" : "message-ok"}>{message}</p>
        )}
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                />
            <button type="submit">{editngId ? "Update" : "Save"}</button>
            {editngId && (
                <button type="button" onClick={handleCancel}>Cancel</button>
            )}
        </form>
        {loading ? (
            <p>Loading...</p>
        ) : (
            <table>

            <thread>
                <tr>
                    <th>Name</th>
                    <th>Actions</th>
                </tr>
            </thread>
            <tbody>
                {propertyTypes.map((propertyType) => (
                    <tr key={propertyType.id}>
                        <td>{propertyType.name}</td>
                        <td>
                            <button onClick={() => handleEdit(propertyType)}>Edit</button>
                            <button onClick={() => handleDelete(propertyType.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
            </table>
        )}
    </div>
);
}
export default PropertyTypePage;