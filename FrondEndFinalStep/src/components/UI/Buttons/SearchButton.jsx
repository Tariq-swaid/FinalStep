import { useMutation } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { StudentService } from "../../../services/Student.service";
import { toast } from "react-toastify";
import Button from "@mui/material/Button";
import useLanguage from "../../../hooks/useLanguage";

function SearchButton() {
  const { t } = useLanguage();
  const token = useSelector((state) => state?.auth?.token);
  const email = useSelector((state) => state?.auth?.user?.email);
  const SeachTeam = useMutation({
    mutationFn: () => StudentService.changeSearchTeam(email?.split("@")[0] || null, true),
    onSuccess: () => toast.success(t('messages.searchFeatureEnabled')),
    onError: (e) => toast.error(e.message || t('messages.unexpectedError'))
  })
  const handleSearchTeam = async () => {
    await SeachTeam.mutateAsync()
  };
  return (
    <>
      {token && <Button variant="contained" sx={{ mt: 2, backgroundColor: "var(--primary-color)", color: "var(--text-color)" }} onClick={handleSearchTeam}>
        {t('buttons.searchTeam')}
      </Button>}
    </>
  )
}

export default SearchButton;
