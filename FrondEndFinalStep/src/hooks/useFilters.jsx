import { useState, useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import SearchService from '../services/Search.service';

const useFilters = (pageNumber = 1, pageSize = 12) => {
    // Filter state
    const [searchTerm, setSearchTerm] = useState('');
    const [projectTypes, setProjectTypes] = useState([]);
    const [technologies, setTechnologies] = useState([]);
    const [supervisorIds, setSupervisorIds] = useState([]);
    const [gender, setGender] = useState('');
    const [numberOfUsers, setNumberOfUsers] = useState(null);
    const [ratingCount, setRatingCount] = useState(null);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

    // Debounced search handler (500ms)
    const handleSearchChange = useCallback((value) => {
        setSearchTerm(value);
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(value);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Toggle handlers for checkbox filters
    const toggleProjectType = useCallback((type) => {
        setProjectTypes((prev) =>
            prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
        );
    }, []);

    const toggleTechnology = useCallback((tech) => {
        setTechnologies((prev) =>
            prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
        );
    }, []);

    const toggleSupervisor = useCallback((supervisorId) => {
        setSupervisorIds((prev) =>
            prev.includes(supervisorId)
                ? prev.filter((id) => id !== supervisorId)
                : [...prev, supervisorId]
        );
    }, []);

    // Reset all filters
    const resetFilters = useCallback(() => {
        setSearchTerm('');
        setDebouncedSearchTerm('');
        setProjectTypes([]);
        setTechnologies([]);
        setSupervisorIds([]);
        setGender('');
        setNumberOfUsers(null);
        setRatingCount(null);
    }, []);

    // Fetch filtered projects using React Query
    const { data, isLoading, isError, error } = useQuery({
        queryKey: [
            'filteredProjects',
            debouncedSearchTerm,
            projectTypes,
            technologies,
            supervisorIds,
            gender,
            numberOfUsers,
            ratingCount,
            pageNumber,
            pageSize,
        ],
        queryFn: () =>
            SearchService.filterWithSearch({
                searchTerm: debouncedSearchTerm,
                projectType: projectTypes.length > 0 ? projectTypes : undefined,
                technologies: technologies.length > 0 ? technologies : undefined,
                supervisorIds: supervisorIds.length > 0 ? supervisorIds : undefined,
                gender: gender || undefined,
                numberOfUsers: numberOfUsers || undefined,
                ratingCount: ratingCount || undefined,
                isDeletedEntity: false,
                pageNumber,
                pageSize,
            }),
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    // Memoize filter state for easy access
    const filters = useMemo(
        () => ({
            searchTerm,
            debouncedSearchTerm,
            projectTypes,
            technologies,
            supervisorIds,
            gender,
            numberOfUsers,
            ratingCount,
        }),
        [searchTerm, debouncedSearchTerm, projectTypes, technologies, supervisorIds, gender, numberOfUsers, ratingCount]
    );

    // Memoize toggle handlers
    const handlers = useMemo(
        () => ({
            handleSearchChange,
            toggleProjectType,
            toggleTechnology,
            toggleSupervisor,
            setGender,
            setNumberOfUsers,
            setRatingCount,
            resetFilters,
        }),
        [handleSearchChange, toggleProjectType, toggleTechnology, toggleSupervisor, resetFilters]
    );

    return {
        // State
        filters,
        // Handlers
        handlers,
        // Query state
        projects: data?.items || [],
        totalCount: data?.totalItems || 0,
        pageNumber: data?.pageNumber || pageNumber,
        pageSize: data?.pageSize || pageSize,
        isLoading,
        isError,
        error,
    };
};

export default useFilters;
