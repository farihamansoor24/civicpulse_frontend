import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { DEMO_ISSUES } from "../data/demoIssues";
import Navbar from "../components/Navbar";
import StatsBar from "../components/StatsBar";
import FilterBar from "../components/FilterBar";
import IssueBoard from "../components/IssueBoard";
import IssueModal from "../components/IssueModal";
import { useDashboardAnimations } from "../hooks/useGsapAnimations";

export default function DashboardPage() {
  const { user } = useAuth();

  const [issues, setIssues] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSeverity, setSelectedSeverity] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  const containerRef = useDashboardAnimations([loading, selectedCategory, selectedSeverity]);

  const fetchIssues = async () => {
    try {
      const { data } = await api.get("/issues");
      setIssues(data.length ? data : DEMO_ISSUES);
    } catch (err) {
      console.warn("Backend unavailable, loading DEMO_ISSUES:", err.message);
      setIssues(DEMO_ISSUES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const handleSaveIssue = async (formData, issueId) => {
    if (issueId) {
      const { data } = await api.patch(`/issues/${issueId}`, formData);
      setIssues((prev) => prev.map((item) => (item._id === issueId ? data : item)));
      setEditingIssue(null);
    } else {
      const { data } = await api.post("/issues", formData);
      setIssues((prev) => [data, ...prev]);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingIssue(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (issue) => {
    setEditingIssue(issue);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingIssue(null);
    setIsModalOpen(false);
  };

  const handleUpvote = async (id) => {
    const { data } = await api.patch(`/issues/${id}/upvote`);
    setIssues((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  const handleStatusChange = async (id, status) => {
    const { data } = await api.patch(`/issues/${id}/status`, { status });
    setIssues((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  const handleDelete = async (id) => {
    await api.delete(`/issues/${id}`);
    setIssues((prev) => prev.filter((item) => item._id !== id));
  };

  const handleSeed = async () => {
    try {
      await api.post("/issues/seed");
      fetchIssues();
    } catch {
      setIssues(DEMO_ISSUES);
    }
  };

  const filteredIssues = issues.filter((issue) => {
    const matchCat = selectedCategory === "All" || issue.category === selectedCategory;
    const matchSev = selectedSeverity === "All" || issue.severity === selectedSeverity;
    return matchCat && matchSev;
  });

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50">
      <Navbar onOpenModal={handleOpenCreateModal} />

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="gsap-fade-up mb-2">
          <h1 className="text-xl font-bold text-slate-900">
            {user?.role === "admin" ? "Maintenance & Triage Dashboard" : "Resident Issue Dashboard"}
          </h1>
          <p className="text-xs text-slate-500">
            {user?.role === "admin"
              ? "Update issue progress, resolve tickets, or remove invalid reports."
              : "Submit new neighborhood issues and upvote urgent priorities."}
          </p>
        </div>

        <StatsBar issues={issues} />

        <div className="gsap-fade-up">
          <FilterBar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSeverity={selectedSeverity}
            setSelectedSeverity={setSelectedSeverity}
            onSeed={handleSeed}
            isAdmin={user?.role === "admin"}
          />
        </div>

        {loading ? (
          <p className="text-center text-slate-500 py-12">Loading dashboard...</p>
        ) : (
          <IssueBoard
            issues={filteredIssues}
            user={user}
            onUpvote={handleUpvote}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onEdit={handleOpenEditModal}
          />
        )}
      </main>

      <IssueModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSaveIssue}
        editingIssue={editingIssue}
      />
    </div>
  );
}