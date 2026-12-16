import { UseEffect, useState } from "react";
import {
    getAllZones,
    getFreeZones,
    createZone,
    deleteZone,
    updateZone,
} from "../services/zoneService";
import { readError } from "../api/api";

function ZonePage() {
    const [zones, setZones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState("false");
    const [form, setForm] = useState({ZoneNumber: "", name: ""});
    const [editingId, setEditingId] = useState(null);
    const [showFree, setShowFree] = useState(false);

    function showMessage(text, error) {
        setMessage(text);
        setIsError(error);
    }

    function loadZones(onlyFree) { 
        const request = onlyFree ? getFreeZones() : getAllZones();
        request
            .then((response) => {
                setZones(response.data);
                setLoading(false);
            })
            .catch((error) => {
                showMessage(readError(error), true);
                setLoading(false);
            });
        }

        useEffect(() => {
            loadZones(false);
        }, []);

        function handleChange(e) {
            setForm({ ...form, [e.target.name]: e.target.value });
        }

        function resetForm() {
            setForm({ ZoneNumber: "", name: "" });
            setEditingId(null);
        }

        function handleSubmit(e) {
            e.preventDefault();
            const data = { zoneNumber: Number(form.ZoneNumber), name: form.name };
            const request = editingId ? updateZone(editingId, data) : createZone(data);

            request
                .then((response) => {
                    showMessage(response.data.message, false);
                    resetForm();
                    loadZones(showFree);
                })
                .catch((error) => showMessage(readError(error), true));
        }

        function handleEdit(zone) {
            setForm({ ZoneNumber: zone.zoneNumber, name: zone.name });
            setEditingId(zone.id);
        }

        function handleDelete(zoneId) {
            if (!window.confirm("Delete this Zone?")) {
                return;
            }
            deleteZone(id)
                .then((response) => {
                    showMessage(response.data.message, false);
                    loadZones(showFree);
                })
                .catch((error) => showMessage(readError(error), true));
        }

        function handleShowAll() {
            setShowFree(false);
            loadZones(false);
        }
        function handleShowFree() {
            setShowFree(true);
            loadZones(true);
        }

        return (
            <div>
                <h2>Zones</h2>
                {message && (
                    <p className={isError ? "message-error" : "message-ok"}>{message}</p>
                )}
                <form onSubmit={handleSubmit}>
                    <input
                        type="number"
                        name="ZoneNumber"
                        placeholder="Zone Number"
                        value={form.ZoneNumber}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">{editingId ? "Update" : "Save"}</button>
                    {editingId && (
                         <button type="button" onClick={resetForm}>Cancel</button>)}
                </form>
                <p>

                <button onClick={handleShowAll}>Show All Zones</button>
                <button onClick={handleShowFree}>Show Free Zones</button>
                </p>
                {loading ? (
                    <p>Loading...</p>
                ) : zones.length === 0 ? (
                    <p>No zones found</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Zone Number</th>
                                <th>Name</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {zones.map((zone) => (
                                <tr key={zone.id}>
                                    <td>{zone.zoneNumber}</td>
                                    <td>{zone.name}</td>
                                    <td>
                                        <button onClick={() => handleEdit(zone)}>Edit</button>
                                        <button onClick={() => handleDelete(zone.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        );
}
        export default ZonePage;



