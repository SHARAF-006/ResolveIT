import { useState } from "react";
import { X } from "lucide-react";

export default function TicketForm({
    onClose,
    onSubmit,
    ticket = null
}) {
    const [form, setForm] = useState({
        title: ticket?.title || "",
        description: ticket?.description || "",
        reportedBy: ticket?.reportedBy || "",
        category: ticket?.category || "Network",
        priority: ticket?.priority || "Medium"
    });

    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        setForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const success = await onSubmit(form);

            if (success) {
                onClose();
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="ticket-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ticket-form-title">

                <div className="modal-header">
                    <div>
                        <h2 id="ticket-form-title">
                            {ticket ? "Edit Ticket" : "Create Ticket"}
                        </h2>
                        <p>Enter the support request details.</p>
                    </div>

                    <button
                        className="icon-button"
                        aria-label="Close form"
                        onClick={onClose}
                        disabled={saving}
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <label>Ticket Title
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter issue title"
                            required
                        />
                    </label>

                    <label>Reported By
                        <input
                            name="reportedBy"
                            value={form.reportedBy}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                        />
                    </label>

                    <div className="form-row">
                        <label>Category
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                <option>Network</option>
                                <option>Hardware</option>
                                <option>Software</option>
                                <option>Other</option>
                            </select>
                        </label>

                        <label>Priority
                            <select
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                                <option>Critical</option>
                            </select>
                        </label>
                    </div>

                    <label>Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Describe the issue..."
                            rows={5}
                            required
                        />
                    </label>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : ticket
                                    ? "Save Changes"
                                    : "Create Ticket"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}