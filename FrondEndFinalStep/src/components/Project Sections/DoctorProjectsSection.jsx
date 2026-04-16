import { useQuery } from "@tanstack/react-query";
import { SearchService } from "../../services";
import CardsView from "../common/CardsView";

export const DoctorProjectsSection = () => {
    const { data: DoctorProjects, isLoading, isError } = useQuery({
        queryKey: ['DoctorProjects'],
        queryFn: () => SearchService.filterWithSearch({ projectType: ['Project By Doctor'] }),
        select: (data) => data?.items || [],
        staleTime: 5 * 60 * 1000,
    });

    return <CardsView Type="Projects" Cards={DoctorProjects} isLoading={isLoading} isError={isError} />;
};
export default DoctorProjectsSection;