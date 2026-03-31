"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  Link2,
  Headphones,
  Smartphone,
  Bell,
  Check,
  X,
  ClipboardList,
  CheckCircle2,
  Clock,
  PartyPopper,
  ArrowLeft,
  Menu,
  Search,
  TrendingUp,
  Activity,
  UserCheck,
  Mail,
  Phone,
  Filter,
} from "lucide-react";
import ToothLogo from "@/components/ToothLogo";

export default function DashboardPage() {
  const [appointments, setAppointments] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const previousCountRef = useRef(0);
  const initialLoadRef = useRef(true);
  const notifRef = useRef(null);

  const fetchAppointments = useCallback(async () => {
    try {
      const res = await fetch("/api/appointments");
      const data = await res.json();
      const newAppointments = data.appointments || [];

      if (
        !initialLoadRef.current &&
        newAppointments.length > previousCountRef.current
      ) {
        const diff = newAppointments.length - previousCountRef.current;
        for (let i = 0; i < diff; i++) {
          const apt = newAppointments[i];
          const alertId = Date.now() + i;
          setAlerts((prev) => [
            ...prev,
            {
              id: alertId,
              name: apt.name,
              service: apt.service,
              time: apt.time,
              date: apt.date,
            },
          ]);
          setTimeout(() => {
            setAlerts((prev) => prev.filter((a) => a.id !== alertId));
          }, 8000);
        }
      }

      previousCountRef.current = newAppointments.length;
      initialLoadRef.current = false;
      setAppointments(newAppointments);
    } catch (err) {
      console.error("Failed to fetch:", err);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
    const interval = setInterval(fetchAppointments, 3000);
    return () => clearInterval(interval);
  }, [fetchAppointments]);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch("/api/appointments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchAppointments();
    } catch (err) {
      console.error("Failed to update:", err);
    }
  };

  const dismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleNavClick = (key) => {
    setActiveView(key);
    setSidebarOpen(false);
  };

  const confirmed = appointments.filter((a) => a.status === "confirmed").length;
  const pending = appointments.filter((a) => a.status === "pending").length;
  const completed = appointments.filter((a) => a.status === "completed").length;
  const cancelled = appointments.filter((a) => a.status === "cancelled").length;

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      !searchQuery ||
      apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.phone?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || apt.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = [
    {
      label: "Total Appointments",
      value: appointments.length,
      icon: <ClipboardList size={24} />,
      bg: "#e0e7ff",
      color: "#4f46e5",
      trend: "+12%",
      trendDir: "up",
    },
    {
      label: "Confirmed",
      value: confirmed,
      icon: <CheckCircle2 size={24} />,
      bg: "#d1fae5",
      color: "#059669",
      trend: "+8%",
      trendDir: "up",
    },
    {
      label: "Pending Review",
      value: pending,
      icon: <Clock size={24} />,
      bg: "#fef3c7",
      color: "#d97706",
      trend: pending > 0 ? `${pending} need action` : "All clear",
      trendDir: pending > 0 ? "down" : "up",
    },
    {
      label: "Completed",
      value: completed,
      icon: <PartyPopper size={24} />,
      bg: "#ccfbf1",
      color: "#0d9488",
      trend: "+15%",
      trendDir: "up",
    },
  ];

  const activities = [
    {
      dot: "green",
      text: (
        <>
          <strong>Emily Rodriguez</strong> appointment confirmed for Teeth
          Whitening
        </>
      ),
      time: "2 minutes ago",
    },
    {
      dot: "blue",
      text: (
        <>
          SMS & Email sent to <strong>James Wilson</strong>
        </>
      ),
      time: "15 minutes ago",
    },
    {
      dot: "orange",
      text: (
        <>
          <strong>Aisha Patel</strong> booked via Chatbot — awaiting
          confirmation
        </>
      ),
      time: "28 minutes ago",
    },
    {
      dot: "teal",
      text: (
        <>
          <strong>Robert Kim</strong> treatment completed — Root Canal
        </>
      ),
      time: "1 hour ago",
    },
    {
      dot: "green",
      text: <>Automation webhook triggered — confirmation batch sent</>,
      time: "2 hours ago",
    },
  ];

  const sidebarItems = [
    {
      icon: <LayoutDashboard size={18} />,
      label: "Dashboard",
      key: "dashboard",
    },
    {
      icon: <CalendarDays size={18} />,
      label: "Appointments",
      key: "appointments",
      badge: pending || null,
    },
    { icon: <Users size={18} />, label: "Patients", key: "patients" },
    {
      icon: <MessageSquare size={18} />,
      label: "Chat Logs",
      key: "chat",
    },
    { icon: <BarChart3 size={18} />, label: "Analytics", key: "analytics" },
    { icon: <Settings size={18} />, label: "Settings", key: "settings" },
  ];

  const notifications = [
    ...appointments
      .filter((a) => a.status === "pending")
      .map((a) => ({
        id: `pending-${a.id}`,
        title: "Pending Appointment",
        message: `${a.name} — ${a.service} on ${a.date}`,
        type: "warning",
        action: () => {
          setActiveView("appointments");
          setShowNotifications(false);
        },
      })),
    {
      id: "system-1",
      title: "System Update",
      message: "Dashboard running smoothly. All services operational.",
      type: "info",
    },
  ];

  // ===== VIEW RENDERERS =====

  const renderDashboardView = () => (
    <>
      {/* Stats */}
      <div className="dash-stats">
        {stats.map((stat, i) => (
          <div
            className="dash-stat-card"
            key={i}
            onClick={() => {
              if (stat.label === "Pending Review" && pending > 0) {
                setActiveView("appointments");
                setFilterStatus("pending");
              } else if (stat.label === "Confirmed") {
                setActiveView("appointments");
                setFilterStatus("confirmed");
              } else if (stat.label === "Completed") {
                setActiveView("appointments");
                setFilterStatus("completed");
              } else {
                setActiveView("appointments");
                setFilterStatus("all");
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <div
              className="dash-stat-icon"
              style={{ background: stat.bg, color: stat.color }}
            >
              {stat.icon}
            </div>
            <div>
              <h3>{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
              <span className={`stat-trend ${stat.trendDir}`}>
                {stat.trendDir === "up" ? "↑" : "⚠"} {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="dash-grid">
        {/* Appointments Table */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3>
              <CalendarDays
                size={18}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  marginRight: 8,
                }}
              />
              Live Appointments
            </h3>
            <div className="live-dot">Live</div>
          </div>
          <table className="apt-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((apt) => (
                <tr key={apt.id} className={apt.isNew ? "new-row" : ""}>
                  <td>
                    <div className="patient-cell">
                      <div className="patient-cell-avatar">
                        {apt.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="patient-cell-info">
                        <h5>{apt.name}</h5>
                        <p>{apt.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td>{apt.service}</td>
                  <td>
                    {apt.date}
                    <br />
                    <span
                      style={{
                        color: "var(--text-tertiary)",
                        fontSize: "0.8125rem",
                      }}
                    >
                      {apt.time}
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill ${apt.status}`}>
                      {apt.status.charAt(0).toUpperCase() +
                        apt.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <div className="apt-actions">
                      {apt.status === "pending" && (
                        <button
                          className="apt-action-btn confirm"
                          title="Confirm"
                          onClick={() =>
                            handleStatusChange(apt.id, "confirmed")
                          }
                        >
                          <Check size={14} />
                        </button>
                      )}
                      {apt.status === "confirmed" && (
                        <button
                          className="apt-action-btn complete"
                          title="Mark Complete"
                          onClick={() =>
                            handleStatusChange(apt.id, "completed")
                          }
                        >
                          <CheckCircle2 size={14} />
                        </button>
                      )}
                      {(apt.status === "pending" ||
                        apt.status === "confirmed") && (
                        <button
                          className="apt-action-btn danger"
                          title="Cancel"
                          onClick={() =>
                            handleStatusChange(apt.id, "cancelled")
                          }
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      textAlign: "center",
                      padding: "3rem",
                      color: "var(--text-tertiary)",
                    }}
                  >
                    No appointments yet. They&apos;ll appear here in real-time
                    when patients book via the chatbot.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {appointments.length > 5 && (
            <div
              style={{
                textAlign: "center",
                padding: "1rem",
                borderTop: "1px solid var(--border-light)",
              }}
            >
              <button
                className="view-all-btn"
                onClick={() => {
                  setActiveView("appointments");
                  setFilterStatus("all");
                }}
              >
                View All {appointments.length} Appointments →
              </button>
            </div>
          )}
        </div>

        {/* Activity Feed */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3>
              <Activity
                size={18}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  marginRight: 8,
                }}
              />
              Activity Feed
            </h3>
          </div>
          <div className="activity-feed">
            {activities.map((activity, i) => (
              <div className="activity-item" key={i}>
                <div className={`activity-dot ${activity.dot}`} />
                <div>
                  <div className="activity-text">{activity.text}</div>
                  <div className="activity-time">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderAppointmentsView = () => (
    <div className="dash-card" style={{ marginTop: 0 }}>
      <div className="dash-card-header" style={{ flexWrap: "wrap", gap: "1rem" }}>
        <h3>
          <CalendarDays
            size={18}
            style={{
              display: "inline",
              verticalAlign: "middle",
              marginRight: 8,
            }}
          />
          All Appointments
        </h3>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {["all", "pending", "confirmed", "completed", "cancelled"].map(
            (status) => (
              <button
                key={status}
                className={`filter-btn ${filterStatus === status ? "active" : ""}`}
                onClick={() => setFilterStatus(status)}
              >
                {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)}
                {status === "pending" && pending > 0 && (
                  <span className="filter-count">{pending}</span>
                )}
              </button>
            )
          )}
        </div>
      </div>
      <table className="apt-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Contact</th>
            <th>Service</th>
            <th>Date & Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAppointments.map((apt) => (
            <tr key={apt.id}>
              <td>
                <div className="patient-cell">
                  <div className="patient-cell-avatar">
                    {apt.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div className="patient-cell-info">
                    <h5>{apt.name}</h5>
                  </div>
                </div>
              </td>
              <td>
                <div style={{ fontSize: "0.8125rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "0.25rem" }}>
                    <Phone size={12} /> {apt.phone}
                  </div>
                  {apt.email && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", color: "var(--text-tertiary)" }}>
                      <Mail size={12} /> {apt.email}
                    </div>
                  )}
                </div>
              </td>
              <td>{apt.service}</td>
              <td>
                {apt.date}
                <br />
                <span style={{ color: "var(--text-tertiary)", fontSize: "0.8125rem" }}>
                  {apt.time}
                </span>
              </td>
              <td>
                <span className={`status-pill ${apt.status}`}>
                  {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                </span>
              </td>
              <td>
                <div className="apt-actions">
                  {apt.status === "pending" && (
                    <button
                      className="apt-action-btn confirm"
                      title="Confirm"
                      onClick={() => handleStatusChange(apt.id, "confirmed")}
                    >
                      <Check size={14} />
                    </button>
                  )}
                  {apt.status === "confirmed" && (
                    <button
                      className="apt-action-btn complete"
                      title="Mark Complete"
                      onClick={() => handleStatusChange(apt.id, "completed")}
                    >
                      <CheckCircle2 size={14} />
                    </button>
                  )}
                  {(apt.status === "pending" || apt.status === "confirmed") && (
                    <button
                      className="apt-action-btn danger"
                      title="Cancel"
                      onClick={() => handleStatusChange(apt.id, "cancelled")}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {filteredAppointments.length === 0 && (
            <tr>
              <td
                colSpan={6}
                style={{
                  textAlign: "center",
                  padding: "3rem",
                  color: "var(--text-tertiary)",
                }}
              >
                {searchQuery || filterStatus !== "all"
                  ? "No appointments match your filter."
                  : "No appointments yet. They'll appear here when patients book via the chatbot."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderPatientsView = () => {
    const uniquePatients = [];
    const seen = new Set();
    appointments.forEach((apt) => {
      if (!seen.has(apt.name)) {
        seen.add(apt.name);
        uniquePatients.push(apt);
      }
    });

    return (
      <div className="dash-card">
        <div className="dash-card-header">
          <h3>
            <Users
              size={18}
              style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }}
            />
            Patient Records ({uniquePatients.length})
          </h3>
        </div>
        <div style={{ padding: "1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
          {uniquePatients.map((patient, i) => {
            const patientApts = appointments.filter((a) => a.name === patient.name);
            return (
              <div key={i} className="patient-card">
                <div className="patient-card-header">
                  <div className="patient-cell-avatar" style={{ width: 48, height: 48, fontSize: "1rem" }}>
                    {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>{patient.name}</h4>
                    <p style={{ fontSize: "0.8125rem", color: "var(--text-tertiary)" }}>
                      {patientApts.length} appointment{patientApts.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="patient-card-details">
                  {patient.phone && (
                    <div className="patient-detail">
                      <Phone size={14} /> {patient.phone}
                    </div>
                  )}
                  {patient.email && (
                    <div className="patient-detail">
                      <Mail size={14} /> {patient.email}
                    </div>
                  )}
                  <div className="patient-detail">
                    <CalendarDays size={14} /> Last: {patient.service}
                  </div>
                </div>
              </div>
            );
          })}
          {uniquePatients.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-tertiary)", gridColumn: "1 / -1" }}>
              No patients yet. Patient records will appear when appointments are booked.
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderChatLogsView = () => (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3>
          <MessageSquare
            size={18}
            style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }}
          />
          Chat Logs
        </h3>
      </div>
      <div className="activity-feed">
        {appointments.map((apt, i) => (
          <div className="activity-item" key={i}>
            <div className="activity-dot green" />
            <div>
              <div className="activity-text">
                <strong>{apt.name}</strong> completed booking flow for{" "}
                <strong>{apt.service}</strong>
              </div>
              <div className="activity-time">
                Booked {apt.date} at {apt.time} • Status:{" "}
                <span className={`status-pill ${apt.status}`} style={{ display: "inline-flex", padding: "0.125rem 0.5rem", fontSize: "0.6875rem" }}>
                  {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
        {appointments.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-tertiary)" }}>
            No chat logs yet. Conversations will appear when patients use the chatbot.
          </div>
        )}
      </div>
    </div>
  );

  const renderAnalyticsView = () => (
    <div>
      <div className="dash-stats">
        {[
          { label: "Total Patients", value: new Set(appointments.map((a) => a.name)).size, icon: <UserCheck size={24} />, bg: "#e0e7ff", color: "#4f46e5" },
          { label: "Booking Rate", value: `${appointments.length > 0 ? Math.round((confirmed / appointments.length) * 100) : 0}%`, icon: <TrendingUp size={24} />, bg: "#d1fae5", color: "#059669" },
          { label: "Cancelled", value: cancelled, icon: <X size={24} />, bg: "#fee2e2", color: "#dc2626" },
          { label: "Completion Rate", value: `${appointments.length > 0 ? Math.round((completed / appointments.length) * 100) : 0}%`, icon: <Activity size={24} />, bg: "#ccfbf1", color: "#0d9488" },
        ].map((stat, i) => (
          <div className="dash-stat-card" key={i}>
            <div className="dash-stat-icon" style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <h3>{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="dash-card" style={{ marginTop: "1.5rem" }}>
        <div className="dash-card-header">
          <h3>
            <BarChart3 size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
            Service Breakdown
          </h3>
        </div>
        <div style={{ padding: "1.5rem" }}>
          {(() => {
            const serviceCounts = {};
            appointments.forEach((a) => {
              serviceCounts[a.service] = (serviceCounts[a.service] || 0) + 1;
            });
            const total = appointments.length || 1;
            return Object.entries(serviceCounts).length > 0 ? (
              Object.entries(serviceCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([service, count], i) => (
                  <div key={i} style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.375rem", fontSize: "0.875rem" }}>
                      <span style={{ fontWeight: 500 }}>{service}</span>
                      <span style={{ color: "var(--text-tertiary)" }}>{count} ({Math.round((count / total) * 100)}%)</span>
                    </div>
                    <div style={{ height: 8, background: "var(--bg-tertiary)", borderRadius: 4, overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: `${(count / total) * 100}%`,
                          background: "var(--gradient-primary)",
                          borderRadius: 4,
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                ))
            ) : (
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-tertiary)" }}>
                No data to display yet.
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );

  const renderSettingsView = () => (
    <div className="dash-card">
      <div className="dash-card-header">
        <h3>
          <Settings size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
          Settings
        </h3>
      </div>
      <div style={{ padding: "1.5rem" }}>
        <div className="settings-group">
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "1rem" }}>Clinic Information</h4>
          <div className="settings-item">
            <label>Clinic Name</label>
            <input type="text" defaultValue="BrightSmile Dental" className="settings-input" readOnly />
          </div>
          <div className="settings-item">
            <label>Address</label>
            <input type="text" defaultValue="123 Dental Ave, Suite 100" className="settings-input" readOnly />
          </div>
          <div className="settings-item">
            <label>Phone</label>
            <input type="text" defaultValue="(123) 456-7890" className="settings-input" readOnly />
          </div>
          <div className="settings-item">
            <label>Email</label>
            <input type="text" defaultValue="hello@brightsmile.com" className="settings-input" readOnly />
          </div>
        </div>
        <div className="settings-group" style={{ marginTop: "2rem" }}>
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "1rem" }}>Notifications</h4>
          <div className="settings-toggle-row">
            <span>Email notifications for new bookings</span>
            <div className="toggle-switch active" />
          </div>
          <div className="settings-toggle-row">
            <span>SMS alerts for cancellations</span>
            <div className="toggle-switch active" />
          </div>
          <div className="settings-toggle-row">
            <span>Daily summary email</span>
            <div className="toggle-switch" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return renderDashboardView();
      case "appointments":
        return renderAppointmentsView();
      case "patients":
        return renderPatientsView();
      case "chat":
        return renderChatLogsView();
      case "analytics":
        return renderAnalyticsView();
      case "settings":
        return renderSettingsView();
      default:
        return renderDashboardView();
    }
  };

  const viewTitles = {
    dashboard: "Dashboard",
    appointments: "Appointments",
    patients: "Patients",
    chat: "Chat Logs",
    analytics: "Analytics",
    settings: "Settings",
  };

  return (
    <div className="dashboard-page">
      {/* Alerts */}
      {alerts.map((alert) => (
        <div className="dash-alert" key={alert.id}>
          <div className="dash-alert-icon">
            <Bell size={22} />
          </div>
          <div className="dash-alert-content">
            <h4>New Appointment!</h4>
            <p>
              <strong>{alert.name}</strong> booked {alert.service} on{" "}
              {alert.date} at {alert.time}
            </p>
          </div>
          <button
            className="dash-alert-close"
            onClick={() => dismissAlert(alert.id)}
          >
            <X size={12} />
          </button>
        </div>
      ))}

      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar toggle */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <ToothLogo size={36} />
          <span>BrightSmile</span>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Main Menu</div>
          {sidebarItems.map((item) => (
            <button
              className={`sidebar-item ${activeView === item.key ? "active" : ""}`}
              key={item.key}
              onClick={() => handleNavClick(item.key)}
            >
              <span className="item-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="item-badge">{item.badge}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">Integrations</div>
          <button className="sidebar-item">
            <span className="item-icon">
              <Link2 size={18} />
            </span>{" "}
            Make.com
          </button>
          <button className="sidebar-item">
            <span className="item-icon">
              <Headphones size={18} />
            </span>{" "}
            Voiceflow
          </button>
          <button className="sidebar-item">
            <span className="item-icon">
              <Smartphone size={18} />
            </span>{" "}
            Twilio SMS
          </button>
        </div>

        <a href="/" className="sidebar-back-link">
          <ArrowLeft size={16} />
          Back to Website
        </a>

        <div className="sidebar-profile">
          <div className="sidebar-profile-avatar">DS</div>
          <div className="sidebar-profile-info">
            <h5>Dr. Sarah Smith</h5>
            <p>Lead Dentist</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dash-main">
        <div className="dash-topbar">
          <div>
            {activeView === "dashboard" ? (
              <>
                <h1>
                  Good{" "}
                  {new Date().getHours() < 12
                    ? "Morning"
                    : new Date().getHours() < 17
                    ? "Afternoon"
                    : "Evening"}
                  , Dr. Smith 👋
                </h1>
                <p>
                  Here&apos;s what&apos;s happening with your clinic today —{" "}
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </>
            ) : (
              <h1>{viewTitles[activeView]}</h1>
            )}
          </div>

          <div className="topbar-actions">
            <div className="topbar-search-wrapper">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="topbar-search"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="notif-wrapper" ref={notifRef}>
              <button
                className="topbar-notification"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                {pending > 0 && <span className="notif-dot" />}
              </button>
              {showNotifications && (
                <div className="notif-dropdown">
                  <div className="notif-dropdown-header">
                    <h4>Notifications</h4>
                    <span className="notif-count">{notifications.length}</span>
                  </div>
                  {notifications.map((notif) => (
                    <div
                      className={`notif-item ${notif.type}`}
                      key={notif.id}
                      onClick={() => {
                        if (notif.action) notif.action();
                        setShowNotifications(false);
                      }}
                      style={{ cursor: notif.action ? "pointer" : "default" }}
                    >
                      <div
                        className="notif-item-dot"
                        style={{
                          background:
                            notif.type === "warning"
                              ? "var(--warning)"
                              : "var(--info)",
                        }}
                      />
                      <div>
                        <h5>{notif.title}</h5>
                        <p>{notif.message}</p>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-tertiary)", fontSize: "0.875rem" }}>
                      No new notifications
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {renderActiveView()}
      </main>
    </div>
  );
}
