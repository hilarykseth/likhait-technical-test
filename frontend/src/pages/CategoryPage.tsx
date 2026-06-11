import React, { useState, useEffect } from "react";
import { COLORS } from "../constants/colors";
import { Button, Modal } from "../vibes";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/api";
import { Category } from "../types";

const CategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [addError, setAddError] = useState("");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editName, setEditName] = useState("");
  const [editError, setEditError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!newName.trim()) {
      setAddError("Name is required.");
      return;
    }
    try {
      await createCategory(newName.trim());
      setNewName("");
      setAddError("");
      setIsAddModalOpen(false);
      loadCategories();
    } catch (err: unknown) {
      setAddError(
        err instanceof Error ? err.message : "Failed to create category.",
      );
    }
  };

  const handleUpdate = async () => {
    if (!editingCategory) return;
    if (!editName.trim()) {
      setEditError("Name is required.");
      return;
    }
    try {
      await updateCategory(editingCategory.id, editName.trim());
      setEditingCategory(null);
      setEditError("");
      loadCategories();
    } catch (err: unknown) {
      setEditError(
        err instanceof Error ? err.message : "Failed to update category.",
      );
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCategory(deleteTarget.id);
      setDeleteTarget(null);
      loadCategories();
    } catch {
      setDeleteTarget(null);
    }
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setEditName(category.name);
    setEditError("");
  };

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "32px",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
  };

  const tableStyle: React.CSSProperties = {
    background: COLORS.background.main,
    borderRadius: "8px",
    border: `1px solid ${COLORS.border}`,
    overflow: "hidden",
  };

  const tableHeaderStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 140px 180px",
    padding: "12px 24px",
    background: COLORS.secondary.s02,
    borderBottom: `1px solid ${COLORS.border}`,
    fontSize: "13px",
    fontWeight: 600,
    color: COLORS.text.secondary,
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
  };

  const rowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 140px 180px",
    padding: "16px 24px",
    borderBottom: `1px solid ${COLORS.border}`,
    alignItems: "center",
  };

  const nameStyle: React.CSSProperties = {
    fontSize: "16px",
    fontWeight: 500,
    color: COLORS.text.primary,
  };

  const countStyle: React.CSSProperties = {
    fontSize: "15px",
    color: COLORS.text.secondary,
  };

  const actionsStyle: React.CSSProperties = {
    display: "flex",
    gap: "8px",
    justifyContent: "flex-end",
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px 12px",
    fontSize: "16px",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "6px",
    outline: "none",
    boxSizing: "border-box" as const,
    color: COLORS.text.primary,
  };

  const errorStyle: React.CSSProperties = {
    color: COLORS.danger,
    fontSize: "13px",
    marginTop: "6px",
  };

  const modalActionsStyle: React.CSSProperties = {
    display: "flex",
    gap: "8px",
    justifyContent: "flex-end",
    marginTop: "24px",
  };

  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  const emptyStyle: React.CSSProperties = {
    padding: "48px",
    textAlign: "center" as const,
    color: COLORS.text.secondary,
    fontSize: "16px",
  };

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Categories</h1>
        <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
          + Add Category
        </Button>
      </div>

      {loading ? (
        <div style={loadingStyle}>Loading...</div>
      ) : (
        <div style={tableStyle}>
          <div style={tableHeaderStyle}>
            <span>Name</span>
            <span>Expenses</span>
            <span />
          </div>

          {categories.length === 0 ? (
            <div style={emptyStyle}>No categories yet.</div>
          ) : (
            categories.map((category, index) => (
              <div
                key={category.id}
                style={{
                  ...rowStyle,
                  borderBottom:
                    index === categories.length - 1
                      ? "none"
                      : `1px solid ${COLORS.border}`,
                }}
              >
                <span style={nameStyle}>{category.name}</span>
                <span style={countStyle}>{category.expense_count ?? 0}</span>
                <div style={actionsStyle}>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => openEditModal(category)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => setDeleteTarget(category)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add Category Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setNewName("");
          setAddError("");
        }}
        title="Add Category"
      >
        <div>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 600,
              color: COLORS.text.primary,
              marginBottom: "6px",
            }}
          >
            Category Name
          </label>
          <input
            style={inputStyle}
            type="text"
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
              setAddError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="e.g. Subscriptions"
            autoFocus
          />
          {addError && <div style={errorStyle}>{addError}</div>}
        </div>
        <div style={modalActionsStyle}>
          <Button
            variant="secondary"
            onClick={() => {
              setIsAddModalOpen(false);
              setNewName("");
              setAddError("");
            }}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            Add Category
          </Button>
        </div>
      </Modal>

      {/* Edit Category Modal */}
      <Modal
        isOpen={!!editingCategory}
        onClose={() => {
          setEditingCategory(null);
          setEditError("");
        }}
        title="Edit Category"
      >
        <div>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 600,
              color: COLORS.text.primary,
              marginBottom: "6px",
            }}
          >
            Category Name
          </label>
          <input
            style={inputStyle}
            type="text"
            value={editName}
            onChange={(e) => {
              setEditName(e.target.value);
              setEditError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleUpdate()}
            autoFocus
          />
          {editError && <div style={errorStyle}>{editError}</div>}
        </div>
        <div style={modalActionsStyle}>
          <Button
            variant="secondary"
            onClick={() => {
              setEditingCategory(null);
              setEditError("");
            }}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Category"
      >
        <p
          style={{
            color: COLORS.text.primary,
            fontSize: "16px",
            margin: "0 0 8px",
          }}
        >
          Are you sure you want to delete{" "}
          <strong>"{deleteTarget?.name}"</strong>?
        </p>
        {(deleteTarget?.expense_count ?? 0) > 0 && (
          <p
            style={{
              color: COLORS.danger,
              fontSize: "14px",
              margin: "0",
            }}
          >
            This will also permanently delete{" "}
            <strong>{deleteTarget?.expense_count}</strong> associated expense
            {deleteTarget?.expense_count === 1 ? "" : "s"}.
          </p>
        )}
        <div style={modalActionsStyle}>
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CategoryPage;
