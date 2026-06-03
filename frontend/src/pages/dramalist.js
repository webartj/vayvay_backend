import React, { useState, useEffect, useCallback, useRef } from "react";
import Head from "next/head";
import styles from "../styles/DramaList.module.css";
import RootLayout from "../component/layout/Layout";
import Searching from "../extra/Searching";
import { useDispatch, useSelector } from "react-redux";
import {
    getInitialSearchSuggestion,
    getSearchedSuggestion,
    getMovieDetails,
} from "../store/filmListSlice";
import { openDialog } from "../store/dialogueSlice";
import FilmListDialogue from "../component/filmList/FilmListDialogue";
import { IconPlus } from "@tabler/icons-react";
import defaultMoviePoster from "../assets/images/default-movie-poster.jpg";
import { CircularProgress } from "@mui/material";

const DramaList = () => {
    const dispatch = useDispatch();
    const { searchSuggestions, isLoading } = useSelector((state) => state.filmsList);
    const { dialogueType } = useSelector((state) => state.dialogue);

    const [search, setSearch] = useState("");
    const [start, setStart] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isWaiting, setIsWaiting] = useState(false);
    const observer = useRef();
    const timerRef = useRef(null);

    const lastElementRef = useCallback(
        (node) => {
            if (isLoading || isWaiting) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasMore && !search) {
                    setIsWaiting(true);
                }
            });
            if (node) observer.current.observe(node);
        },
        [isLoading, isWaiting, hasMore, search]
    );

    useEffect(() => {
        if (isWaiting) {
            timerRef.current = setTimeout(() => {
                setStart((prevStart) => prevStart + 1);
                setIsWaiting(false);
            }, 2000); // 4 seconds delay
        }
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [isWaiting]);

    useEffect(() => {
        if (!search) {
            dispatch(getInitialSearchSuggestion({ start }));
        }
    }, [dispatch, start, search]);

    useEffect(() => {
        // If we got less than 20 items, there's probably no more data
        // (Assuming limit is 20 as per requirement)
        if (searchSuggestions.length > 0 && searchSuggestions.length % 20 !== 0) {
            // This is a rough check. Ideally the API returns a 'hasNext' flag.
            // setHasMore(false);
        }
    }, [searchSuggestions]);

    const handleSearch = (val) => {
        setSearch(val);
        if (val) {
            dispatch(getSearchedSuggestion(val));
        } else {
            setStart(1);
            dispatch(getInitialSearchSuggestion({ start: 1 }));
        }
    };

    const handleCreateClick = (e, bookId) => {
        e.stopPropagation();
        dispatch(getMovieDetails(bookId)).then((res) => {
            if (res.payload?.status) {
                dispatch(openDialog({ type: "filmList", data: { ...res.payload.data, isDrama: true } }));
            }
        });
    };

    return (
        <div className="userPage">
            <div className={styles.container}>
                <Head>
                    <title>Frontend</title>
                    <link
                        rel="stylesheet"
                        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
                    />
                </Head>

                {dialogueType === "filmList" && (
                    <FilmListDialogue page={1} size={20} />
                )}

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <span className={styles.brandText}>Drama Collection</span>
                    <Searching
                        type="server"
                        placeholder="Search dramas..."
                        actionShow={false}
                        serverSearching={handleSearch}
                    />
                </div>

                <div className={styles.filmGrid}>
                    {searchSuggestions
                        ?.filter((drama) => drama && Object.keys(drama).length > 0) // empty {} remove
                        .map((drama, index, filteredData) => {
                            const isLastElement = filteredData.length === index + 1;
                            // Using bookId as a stable key to prevent unnecessary flickers during re-renders
                            const uniqueKey = drama.bookId || `drama-${index}-${drama.name}`;

                            return (
                                <div
                                    key={uniqueKey}
                                    className={styles.filmCard}
                                    ref={isLastElement ? lastElementRef : null}
                                >
                                    <img
                                        src={drama.image || drama.poster}
                                        alt={drama.bookName || drama.name}
                                        className={styles.cardImage}
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.src = defaultMoviePoster.src;
                                        }}
                                    />

                                    <div className={styles.cardOverlay}></div>

                                    <button
                                        className={styles.iconButton}
                                        onClick={(e) => handleCreateClick(e, drama.bookId)}
                                        title="Create Drama"
                                    >
                                        <IconPlus size={20} />
                                    </button>

                                    <div className={styles.cardContent}>
                                        <h3 className={styles.cardTitle}>
                                            {drama.bookName || drama.name}
                                        </h3>
                                        <span className={styles.cardDescription}>
                                            {drama.description}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}

                    {!isLoading && !isWaiting &&
                        searchSuggestions?.filter(
                            (drama) => drama && Object.keys(drama).length > 0
                        ).length === 0 && (
                            <div className={styles.noData}>No dramas found.</div>
                        )}
                </div>

            </div>
        </div>
    );
};

export default DramaList;
DramaList.getLayout = function getLayout(page) {
    return <RootLayout>{page}</RootLayout>;
};