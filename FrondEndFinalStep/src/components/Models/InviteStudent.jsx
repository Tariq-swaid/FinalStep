import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ProjectService, SearchService, UserInvitationService } from "../../services";
import SearchIcon from '@mui/icons-material/Search';
import useLanguage from "../../hooks/useLanguage";

function InviteStudent({ handleClose, ProjectId }) {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const { t } = useLanguage();
  // ✅ جلب الطلاب من API
  const { isPending, mutateAsync: searchStudent } = useMutation({
    mutationFn: () => SearchService.SimpleSearch(search),
    onSuccess: (data) => {
      setStudents(
        data.objects.filter(o => o.entityType === "User" || o.entityType === "Students")
      );
    },
    onError: () => setStudents([])
  });

  const inviteMutation = useMutation({
    mutationFn: (data) => UserInvitationService.SendInvitation(data),
    onSuccess: () => {
      toast.success(t('messages.inviteSentSuccessfully'));
    },
    onError: () => toast.error(t('messages.errorSendingInvite')),

  });

  const handleInvite = async (studentId) => {

    const payload = {
      projectId: ProjectId,
      invitedIds: [studentId],
      targetType: 1,
    };
    await inviteMutation.mutateAsync(payload);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[var(--primary-color--overlay)] z-50">
      <div className="bg-[var(--bg-color)] flex flex-col justify-between rounded-2xl shadow-xl w-full max-w-lg p-6 h-[80vh]">
        {/* العنوان */}
        <h2 className="text-center text-xl font-bold text-[var(--primary-color)] mb-6">
          {t('modals.inviteTeammate')}
        </h2>

        {/* حقل البحث */}
        <div className="relative  w-full max-w-md mb-6">
          <input
            type="text"
            placeholder={t('modals.searchTeammateHelp')}
            onChange={(e) => { searchStudent(e.target.value); setSearch(e.target.value); }}

            className="w-full px-4 py-2 pr-12 border rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />

        </div>

        {/* قائمة الطلاب */}
        <div className="flex-1 items-center content-center center text-center">
          {isPending ? (
            <p className="text-center text-[var(--text-color)]">{t('messages.loadingStudents')}</p>
          ) : students.length === 0 ? (
            <p className="text-center text-[var(--text-color)">{t('messages.noMatchingStudents')}</p>
          ) : (
            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex my-4 items-center justify-between border rounded-xl p-4 shadow-sm"
                >
                  <div>
                    <p className=" text-sm">
                      <span className="text-[var(--text-dark)] font-bold">{t('profile.name')}:</span> {student.title}
                    </p>

                  </div>
                  <button
                    onClick={() => handleInvite(student.id)}
                    className="px-4 py-2 bg-[var(--primary-color)] text-{var(--text-color)} rounded-full hover:bg-[var(--primary-color-hover)] transition"
                  >
                    {t('buttons.invite')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* أزرار التحكم */}
        <div className="flex  justify-end gap-3 mt-6">
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100  transition"
          >
            {t('common.cancel')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InviteStudent;
