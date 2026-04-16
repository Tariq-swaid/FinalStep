import { useQuery } from "@tanstack/react-query";
import { StudentService } from "../../services";
import CardsView from "../common/CardsView";

export const StudentsSearchingSection = () => {
    const { data: StudentSearchProject, isLoading, isError } = useQuery({
        queryKey: ['StudentSearchProject'],
        queryFn: () => StudentService.getStudentSearchProject(),
        select: (data) => data?.items || [],
        staleTime: 5 * 60 * 1000,
    });

    return <CardsView Type="Profiles" Cards={StudentSearchProject} isLoading={isLoading} isError={isError} />;
};
export default StudentsSearchingSection;