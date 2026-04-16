import React, { useState, useMemo } from "react";
import { Plus, X, Edit2, Check } from "lucide-react";
import { TechnologyService } from "../../services";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
const TechnologiesPage = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error: queryError,
  } = useQuery({
    queryKey: ["GetTechnology"],
    queryFn: () => TechnologyService.GetTechnology(),
    enabled: !!token,
  });

  // Add Technology Mutation
  const addMutation = useMutation({
    mutationFn: (technologyName) =>
      TechnologyService.AddTechnology({ technologyName }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetTechnology"] });
      setNewTech("");
      setError("");
    },
    onError: (error) => {
      setError(error?.message || "فشل في إضافة التقنية");
    },
  });

  // Delete Technology Mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => TechnologyService.DeleteTechnology(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetTechnology"] });
    },
    onError: (error) => {
      console.error("Delete error:", error);
    },
  });

  // Update Technology Mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, technologyName }) =>
      TechnologyService.UpdateTechnology(id, { technologyName }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetTechnology"] });
      setEditingId(null);
      setEditValue("");
    },
    onError: (error) => {
      console.error("Update error:", error);
      alert("فشل في تحديث التقنية");
    },
  });

  // Use API data - handle various response structures
  const technologies = useMemo(() => {
    if (!data) return [];

    if (Array.isArray(data)) return data;
    if (typeof data === "object") {
      if (Array.isArray(data.data)) return data.data;
      if (Array.isArray(data.result)) return data.result;
      if (Array.isArray(data.items)) return data.items;
      if (Array.isArray(data.value)) return data.value;

      const values = Object.values(data);
      const foundArray = values.find((val) => Array.isArray(val));
      if (foundArray) return foundArray;
    }
    return [];
  }, [data]);

  console.log("Raw data:", data);
  console.log("Technologies:", technologies);

  const [newTech, setNewTech] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleAddTechnology = () => {
    if (!newTech.trim()) {
      setError("اسم التقنية مطلوب");
      return;
    }

    if (
      technologies.some(
        (tech) => tech.technologyName.toLowerCase() === newTech.toLowerCase()
      )
    ) {
      setError("هذه التقنية موجودة بالفعل");
      return;
    }

    addMutation.mutate(newTech.trim());
  };

  const handleRemoveTechnology = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذه التقنية؟")) {
      deleteMutation.mutate(id);
    }
  };

  const handleStartEdit = (tech) => {
    setEditingId(tech.id);
    setEditValue(tech.technologyName);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const handleSaveEdit = (id) => {
    if (!editValue.trim()) {
      alert("اسم التقنية مطلوب");
      return;
    }

    if (
      technologies.some(
        (tech) =>
          tech.id !== id &&
          tech.technologyName.toLowerCase() === editValue.toLowerCase()
      )
    ) {
      alert("هذه التقنية موجودة بالفعل");
      return;
    }

    updateMutation.mutate({ id, technologyName: editValue.trim() });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTechnology();
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p>جاري التحميل...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <div
          className="p-4 rounded-lg"
          style={{
            backgroundColor: "var(--status-rejected-bg)",
            color: "var(--danger-color)",
          }}
        >
          <p className="font-semibold mb-2">خطأ في تحميل التقنيات</p>
          <p className="text-sm">
            {queryError?.message || "حدث خطأ أثناء جلب البيانات"}
          </p>
        </div>
      </div>
    );
  }

  console.log("Technologies data:", data);

  return (
    <div className="p-6">
      <h1
        className="text-2xl font-bold mb-6"
        style={{ color: "var(--text-color)" }}
      >
        إدارة التقنيات
      </h1>

      {/* Add Technology Section */}
      <div
        className="p-6 rounded-2xl mb-6 shadow-sm"
        style={{
          backgroundColor: "var(--bg-color)",
          border: "1px solid var(--border-color)",
        }}
      >
        <h2
          className="text-lg font-semibold mb-4"
          style={{ color: "var(--text-color)" }}
        >
          إضافة تقنية جديدة
        </h2>

        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={newTech}
              onChange={(e) => {
                setNewTech(e.target.value);
                setError("");
              }}
              onKeyPress={handleKeyPress}
              placeholder="أدخل اسم التقنية"
              className="w-full px-4 py-2.5 rounded-lg transition-all"
              style={{
                border: error
                  ? "1px solid var(--danger-color)"
                  : "1px solid var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-color)",
              }}
            />
            {error && (
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--danger-color)" }}
              >
                {error}
              </p>
            )}
          </div>

          <button
            onClick={handleAddTechnology}
            disabled={addMutation.isPending}
            className="px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-text)",
              boxShadow: "var(--btn-shadow)",
              opacity: addMutation.isPending ? 0.6 : 1,
              cursor: addMutation.isPending ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!addMutation.isPending) {
                e.currentTarget.style.backgroundColor =
                  "var(--btn-primary-hover)";
                e.currentTarget.style.boxShadow = "var(--btn-shadow-hover)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--btn-primary-bg)";
              e.currentTarget.style.boxShadow = "var(--btn-shadow)";
            }}
          >
            <Plus className="w-5 h-5" />
            {addMutation.isPending ? "جاري الإضافة..." : "إضافة"}
          </button>
        </div>
      </div>

      {/* Technologies List */}
      <div
        className="p-6 rounded-2xl shadow-sm"
        style={{
          backgroundColor: "var(--bg-color)",
          border: "1px solid var(--border-color)",
        }}
      >
        <h2
          className="text-lg font-semibold mb-4"
          style={{ color: "var(--text-color)" }}
        >
          التقنيات المتاحة ({technologies.length})
        </h2>

        {technologies.length === 0 ? (
          <p
            className="text-center py-8"
            style={{ color: "var(--text-color-secondary)" }}
          >
            لا توجد تقنيات حالياً
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {technologies.map((tech) => (
              <div
                key={tech.id}
                className="flex items-center justify-between p-3 rounded-lg transition-all"
                style={{
                  backgroundColor: "var(--card-bg)",
                  border: "1px solid var(--border-color)",
                }}
              >
                {editingId === tech.id ? (
                  <>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") handleSaveEdit(tech.id);
                        if (e.key === "Escape") handleCancelEdit();
                      }}
                      className="flex-1 px-2 py-1 rounded border"
                      style={{
                        backgroundColor: "var(--bg-color)",
                        color: "var(--text-color)",
                        border: "1px solid var(--border-color)",
                      }}
                      autoFocus
                    />
                    <div className="flex gap-1 mr-2">
                      <button
                        onClick={() => handleSaveEdit(tech.id)}
                        disabled={updateMutation.isPending}
                        className="p-1.5 rounded-lg transition-all"
                        style={{
                          color: "var(--success-color)",
                          opacity: updateMutation.isPending ? 0.6 : 1,
                        }}
                        onMouseEnter={(e) => {
                          if (!updateMutation.isPending) {
                            e.currentTarget.style.backgroundColor =
                              "var(--status-approved-bg)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        title="حفظ"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        disabled={updateMutation.isPending}
                        className="p-1.5 rounded-lg transition-all"
                        style={{
                          color: "var(--danger-color)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--status-rejected-bg)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        title="إلغاء"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span
                      className="font-medium"
                      style={{ color: "var(--text-color)" }}
                    >
                      {tech.technologyName}
                    </span>

                    <div className="flex gap-1">
                      <button
                        onClick={() => handleStartEdit(tech)}
                        className="p-1.5 rounded-lg transition-all"
                        style={{
                          color: "var(--text-color-secondary)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--hover-bg)";
                          e.currentTarget.style.color = "var(--text-color)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.style.color =
                            "var(--text-color-secondary)";
                        }}
                        title="تعديل التقنية"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleRemoveTechnology(tech.id)}
                        className="p-1.5 rounded-lg transition-all"
                        style={{
                          color: "var(--danger-color)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--status-rejected-bg)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                        title="حذف التقنية"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnologiesPage;
