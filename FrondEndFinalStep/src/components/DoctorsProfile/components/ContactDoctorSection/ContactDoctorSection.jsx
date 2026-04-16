import React, { useState } from "react";
import SectionCard from "../../shared/SectionCard";
import {
  Share,
  Message,
  WhatsApp,
  Phone,
  ContentCopy,
  Check,
  School,
  Email,
} from "@mui/icons-material";
import useLanguage from "../../../../hooks/useLanguage";
import InvitationButton from "../../../UI/InvitationButton";

const ContactDoctorSection = ({ doctorName, doctorId, phoneNumber, email }) => {
  const { t } = useLanguage();

  // UI States
  const [showContactModal, setShowContactModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Helpers
  const profileLink = `${window.location.origin}/doctor/${doctorId}`;
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  const handleShareProfile = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Dr. ${doctorName}`,
          url: profileLink,
        });
      } catch (error) {
        console.log(error);
      }
    } else {
      navigator.clipboard.writeText(profileLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyContact = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <SectionCard
        title={`${t("contact.contactDoctor")} ${doctorName}`}
        icon={<Message sx={{ color: "var(--primary-color)" }} />}
      >
        <div className="space-y-4 mt-4">
          <InvitationButton
            receiverId={doctorId}
            targetType={2}
            buttonLabel={t("contact.requestSupervision")}
            buttonIcon={<School className="text-lg" />}
          />

          {/* ... Other buttons ... */}
          <button
            onClick={handleShareProfile}
            className="w-full bg-[var(--bg-light)] text-[var(--text-color)] border border-[var(--border-color)] px-4 py-3 rounded-lg hover:bg-[var(--hover-bg)] transition-all flex items-center justify-center gap-2 text-base font-medium mt-3"
          >
            <Share className="text-lg" />
            {t("contact.shareProfile")}
            {copied && <Check fontSize="small" className="text-green-500" />}
          </button>

          <button
            onClick={() => setShowContactModal(true)}
            className="w-full bg-[var(--btn-success-bg)] text-white px-4 py-3 rounded-lg hover:bg-[var(--btn-success-hover)] transition-all flex items-center justify-center gap-2 text-base font-medium shadow-md mt-3"
            style={{ backgroundColor: "var(--btn-success-bg)" }}
          >
            <Message className="text-lg" />
            {t("contact.sendMessage")}
          </button>
        </div>
      </SectionCard>

      {/* --- CONTACT MODAL --- */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[var(--modal-bg)] rounded-xl p-6 max-w-md w-full border border-[var(--border-color)]">
            {/* Keep existing UI */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-[var(--text-color)] flex items-center">
                <Message className="ml-2 text-[var(--primary-color)]" />
                تواصل مع د. {doctorName}
              </h3>
              <button onClick={() => setShowContactModal(false)}>
                <Close className="text-[var(--text-color-secondary)]" />
              </button>
            </div>

            {/* Phone */}
            <div className="bg-[var(--bg-light)] rounded-lg p-4 border border-[var(--border-color)] mb-3">
              <div className="flex justify-between">
                <span className="font-bold flex items-center">
                  <Phone className="ml-2 text-[var(--primary-color)]" />{" "}
                  {t("contact.phoneNumber")}
                </span>
                <button onClick={() => handleCopyContact(phoneNumber)}>
                  <ContentCopy
                    fontSize="small"
                    className="text-[var(--text-color-secondary)]"
                  />
                </button>
              </div>
              <p className="text-center mt-2 text-lg font-semibold">
                {phoneNumber}
              </p>
            </div>

            {/* Email */}
            <div className="bg-[var(--bg-light)] rounded-lg p-4 border border-[var(--border-color)] mb-3">
              <div className="flex justify-between">
                <span className="font-bold flex items-center">
                  <Email className="ml-2 text-[var(--primary-color)]" />{" "}
                  {t("common.email")}
                </span>
                <button onClick={() => handleCopyContact(email)}>
                  <ContentCopy
                    fontSize="small"
                    className="text-[var(--text-color-secondary)]"
                  />
                </button>
              </div>
              <p className="text-center mt-2 text-lg font-semibold break-all">
                {email}
              </p>
            </div>

            {/* WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-green-500 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600"
            >
              <WhatsApp /> {t("contact.openWhatsapp")}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactDoctorSection;
