import StartNow from "../UI/Buttons/StartNow";
import HeroImage from "../../assets/Images/HeroImage.png";
import { Search, Loader2 } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import { useQuery } from "@tanstack/react-query";
import { SearchService } from "../../services/Search.service";
import { useState, useRef, useEffect } from "react";
import SearchResultsPreview from "../common/SearchResultsPreview";

const HeroSection = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState(""); // 1. New state for the actual API query
  const [showResults, setShowResults] = useState(false);
  const searchContainerRef = useRef(null);

  // 2. Debounce Logic: Updates 'debouncedTerm' only after user stops typing for 500ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500); // 500ms delay

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  // 3. Optimized Query
  const { data, isError, isLoading, isSuccess, error } = useQuery({
    queryKey: ["SimpleSearch", debouncedTerm], // Depends on debouncedTerm, not searchTerm
    queryFn: () => SearchService.SimpleSearch(debouncedTerm),
    // Only run query if debouncedTerm is not empty
    enabled: !!debouncedTerm.trim(),
    retry: false,
    keepPreviousData: true, // Optional: keeps old results while fetching new ones for smoother UI
  });

  // Handle Opening the Dropdown
  useEffect(() => {
    // Open if we have data OR if there is an error
    if ((isSuccess && data) || isError) {
      setShowResults(true);
    }
    // Close if search is cleared
    if (!searchTerm.trim()) {
      setShowResults(false);
    }
  }, [data, isSuccess, isError, searchTerm]);

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 4. Manual search (Enter key or Button) just forces the menu open or focuses
  // The fetching is now handled automatically by useQuery + Debounce
  const handleManualTrigger = () => {
    if (searchTerm.trim()) {
      setShowResults(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleManualTrigger();
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col-reverse lg:flex-row justify-center items-center min-h-screen bg-[var(--primary-color)] px-4 sm:px-6 lg:px-8 py-6 mx-auto  mt-4 sm:mt-6 lg:mt-10 rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] mb-16">
        {/* ... (Existing Text and Image Content remains unchanged) ... */}

        {/* Text Content */}
        <div className="w-full lg:w-[40%] text-center lg:text-right flex flex-col animate-fade-in-up lg:animate-fade-in-left mt-4 lg:mt-0 md:mt-9">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-6 text-[var(--text-light)] font-medium leading-tight animate-slide-down">
            {t("HeroSection.startYourProject")}
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 sm:mb-8 text-[var(--text-light)] opacity-90 leading-relaxed animate-slide-up animation-delay-300">
            {t("HeroSection.discoverNewProjects")}
          </p>
          <div className="animate-bounce-in animation-delay-600">
            <StartNow
              className="hover:scale-110 active:scale-95 transition-all duration-300 ease-out cursor-pointer shadow-lg hover:shadow-xl"
              Text={t("HeroSection.startNowButton")}
            />
          </div>
        </div>

        {/* Image Container */}
        <div className="w-full lg:w-[56%] mb-4 lg:mb-0 animate-fade-in-up lg:animate-fade-in-right md:mr-14">
          <img
            src={HeroImage}
            alt="Team collaboration"
            className="w-full h-auto rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] shadow-lg transform hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>
      </div>

      {/* Search Bar */}
      <div
        ref={searchContainerRef}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[90%] sm:w-[85%] lg:w-[80%] max-w-3xl p-2 animate-slide-up animation-delay-900"
      >
        <div className="bg-[var(--bg-color)] p-1 sm:p-2 rounded-xl sm:rounded-2xl flex items-center justify-between shadow-2xl backdrop-blur-sm hover:shadow-3xl transition-shadow duration-300">
          <input
            type="text"
            placeholder={t("HeroSection.searchPlaceholder")}
            value={searchTerm}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-base sm:text-lg border-none outline-none text-right placeholder-gray-400 bg-transparent rounded-xl sm:rounded-2xl focus:placeholder-gray-300 transition-colors duration-300 text-[var(--text-color)]"
            // 5. Update state immediately on type
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleManualTrigger}
            disabled={isLoading}
            className="bg-[var(--primary-color)] text-[var(--text-light)] rounded-lg sm:rounded-xl ml-2 sm:ml-3 p-2 sm:p-3 hover:bg-opacity-90 hover:scale-110 active:scale-95 transition-all duration-300 ease-out group disabled:opacity-70 disabled:scale-100"
          >
            {isLoading ? (
              <Loader2 className="animate-spin w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Search
                size={20}
                className="sm:w-6 sm:h-6 text-[var(--text-light)] group-hover:rotate-12 transition-transform duration-300"
              />
            )}
          </button>
        </div>

        {/* Search Results Preview */}
        {showResults && (
          <SearchResultsPreview
            results={data}
            onClose={() => setShowResults(false)}
            OnError={isError}
            errorMessage={error}
          />
        )}
      </div>
    </div>
  );
};

export default HeroSection;
