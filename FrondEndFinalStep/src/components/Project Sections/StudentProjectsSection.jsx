import { useQuery } from "@tanstack/react-query";
import { ProjectService } from "../../services";
import CardsView from "../common/CardsView";

export const StudentProjectsSection = () => {
    const { data: StudentProjects, isLoading, isError } = useQuery({
        queryKey: ['StudentProjects'],
        queryFn: () => ProjectService.getAllStudentsProjects(),
        select: (data) => data?.items || [],
        staleTime: 5 * 60 * 1000,
    });

    return <CardsView Type="Projects" Cards={StudentProjects} isLoading={isLoading} isError={isError} />;
};
export default StudentProjectsSection;