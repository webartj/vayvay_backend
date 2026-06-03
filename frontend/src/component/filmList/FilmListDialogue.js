import { Box, Modal, Typography } from "@mui/material"; import ReactSelect from "react-select";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import { getFilmActiveCategory } from "../../store/filmSlice";
import { toast } from "react-toastify";
import Input from "../../extra/Input";
import Button from "../../extra/Button";
import Selector from "../../extra/Selector";
import { projectName } from "../../util/config";
import Male from "../../assets/images/placeHolder.png";
import {
  addFilmList,
  editFilmList,
  getFilmList,
  uploadImage,
  getInitialSearchSuggestion,
  getSearchedSuggestion,
  getMovieDetails,
  createSeriesWithEpisodes,
} from "../../store/filmListSlice";
import Image from "next/image";
import { style } from "../../util/commonData";

import { getLanguageOptions } from "../../store/languageSlice";
import { useRouter } from "next/router";
import { getFilmCategoryOptions } from "../../store/filmSlice";

const FilmListDialogue = ({ page, size, search = "" }) => {
  const { dialogue: open, dialogueData } = useSelector(
    (state) => state.dialogue
  );
  const router = useRouter();


  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [maxAdsForFreeView, setMaxAdsForFreeView] = useState("");
  const [posterImagePath, setPosterImagePath] = useState(null);
  const [posterSelectedFile, setPosterSelectedFile] = useState(null);
  const [posterImagePreviewUrl, setPosterImagePreviewUrl] = useState(null);
  const [posterImageError, setPosterImageError] = useState(false);

  const [bannerImagePath, setBannerImagePath] = useState(null);
  const [bannerSelectedFile, setBannerSelectedFile] = useState(null);
  const [bannerImagePreviewUrl, setBannerImagePreviewUrl] = useState(null);
  const [bannerImageError, setBannerImageError] = useState(false);
  const [language, setLanguage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isDramaFlow, setIsDramaFlow] = useState(false);
  const [step, setStep] = useState(1);
  const { searchSuggestions } = useSelector((state) => state.filmsList);
  const [selectedBook, setSelectedBook] = useState(null);
  const [releaseDate, setReleaseDate] = useState("");
  const [bookId, setBookId] = useState("");

  const dispatch = useDispatch();
  const handleCloseAds = () => {
    dispatch(closeDialog());
  };

  useEffect(() => {
    dispatch(getFilmCategoryOptions());
    dispatch(getLanguageOptions());
  }, []);

  const { categoryOptions } = useSelector((state) => state.films);
  const { languageOptions } = useSelector((state) => state.language);

  const [errors, setErrors] = useState({});
  const [type, setType] = useState("");

  const validation = () => {
    let error = {};
    let isValid = true;
    if (!name) {
      isValid = false;
      error["name"] = "Please enter name";
    }
    if (!description) {
      isValid = false;
      error["description"] = "Please enter description";
    }
    if (!posterImagePath && !posterSelectedFile) {
      isValid = false;
      error["posterImage"] = "Please select a poster image";
    }
    if (!bannerImagePath && !bannerSelectedFile) {
      isValid = false;
      error["bannerImage"] = "Please select a banner image";
    }
    if (!category) {
      isValid = false;
      error["category"] = "Please enter category";
    }
    if (!maxAdsForFreeView) {
      isValid = false;
      error["maxAdsForFreeView"] = "Please enter Episodes Available Without Subscription";
    }
    if (!type) {
      isValid = false;
      error["type"] = "Please select a type";
    }
    if (!language) {
      isValid = false;
      error["language"] = "Please select a language";
    }
    setErrors(error);
    return isValid;
  };

  const handleRedirect = () => {
    router.push("/filmList");
  };

  useEffect(() => {
    if (dialogueData) {
      setName(dialogueData?.name);
      setDescription(dialogueData?.description);
      setPosterImagePath(dialogueData?.thumbnail);
      setBannerImagePath(dialogueData?.banner); // Assuming banner is added to dialogueData
      setCategory(dialogueData?.categoryId);
      setType(dialogueData?.type === 1 ? "MOVIE" : "WEB_SERIES");
      setMaxAdsForFreeView(dialogueData?.maxAdsForFreeView);


      if (dialogueData.languageId) {
        setLanguage(dialogueData.languageId);
      } else if (dialogueData.languageName) {
        const lang = languageOptions.find((l) => l.name === dialogueData.languageName);
        if (lang) setLanguage(lang._id);
      }



    }
  }, [dialogueData]);

  useEffect(() => {
    if (dialogueData?.isDrama) {
      setIsDramaFlow(true);
      setStep(2); // Skip search step as data is pre-fetched from DramaList page
      setBookId(dialogueData.bookId || "");
      // dispatch(getInitialSearchSuggestion()); // Not needed anymore for the new flow from DramaList page
    } else {
      setIsDramaFlow(false);
      setStep(2);
    }
  }, [dialogueData]);

  // Debounce search function
  // We should simple use a timeout ref or similar, or just debounce the dispatch.
  // Since we don't have lodash installed, we will use a simple timeout state/ref.
  const [searchTimeout, setSearchTimeout] = useState(null);
  const [categorySearchTimeout, setCategorySearchTimeout] = useState(null);
  const [languageSearchTimeout, setLanguageSearchTimeout] = useState(null);

  const handleSearchChange = (value, { action }) => {
    if (action === 'input-change') {
      if (searchTimeout) clearTimeout(searchTimeout);
      const timeout = setTimeout(() => {
        if (value) {
          dispatch(getSearchedSuggestion(value));
        }
      }, 500);
      setSearchTimeout(timeout);
    }
  };

  const handleCategorySearchChange = (value, { action }) => {
    if (action === 'input-change') {
      if (categorySearchTimeout) clearTimeout(categorySearchTimeout);
      const timeout = setTimeout(() => {
        dispatch(getFilmCategoryOptions(value));
      }, 500);
      setCategorySearchTimeout(timeout);
    }
  };

  const handleLanguageSearchChange = (value, { action }) => {
    if (action === 'input-change') {
      if (languageSearchTimeout) clearTimeout(languageSearchTimeout);
      const timeout = setTimeout(() => {
        dispatch(getLanguageOptions(value));
      }, 500);
      setLanguageSearchTimeout(timeout);
    }
  };

  // const handleBookSelect = (selectedOption) => {
  //   setSelectedBook(selectedOption);
  //   if (selectedOption) {
  //     const bookId = selectedOption.bookId;
  //     setBookId(bookId);
  //     dispatch(getMovieDetails(bookId)).then((res) => {
  //       if (res.payload?.status) {
  //         const data = res.payload.data;
  //         setName(data.name);
  //         setDescription(data.description);
  //         setPosterImagePath(data.poster);
  //         setReleaseDate(data.releaseDate || moment().format("YYYY-MM-DD"));
  //         setStep(2);
  //       } else {
  //         toast.error(res.payload?.message || "Failed to fetch details");
  //       }
  //     });
  //   }
  // };



  // Separate file selection handlers for poster and banner
  const handlePosterFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPosterSelectedFile(file);
      setErrors({ ...errors, posterImage: "" });

      const localPreviewUrl = URL.createObjectURL(file);
      setPosterImagePreviewUrl(localPreviewUrl);
      setPosterImageError(false);
    }
  };

  const handleBannerFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setBannerSelectedFile(file);
      setErrors({ ...errors, bannerImage: "" });

      const localPreviewUrl = URL.createObjectURL(file);
      setBannerImagePreviewUrl(localPreviewUrl);
      setBannerImageError(false);
    }
  };

  // Updated submit handler to upload both poster and banner
  const handleSubmit = async () => {

    if (!validation()) {
      return;
    }

    setIsSubmitting(true);

    // Removed incomplete block

    try {
      let finalPosterImagePath = posterImagePath;
      let finalBannerImagePath = bannerImagePath;

      // Upload poster image if a new file is selected
      if (posterSelectedFile) {
        const folderStructure = `${projectName}/admin/filmPoster`;

        const formData = new FormData();
        formData.append("folderStructure", folderStructure);
        formData.append("keyName", posterSelectedFile.name);
        formData.append("content", posterSelectedFile);

        const uploadResponse = await dispatch(uploadImage(formData)).unwrap();

        if (!uploadResponse?.data?.status) {
          toast.error("Failed to upload poster image");
          setIsSubmitting(false);
          return;
        }

        finalPosterImagePath = uploadResponse.data.url;
      }

      // Upload banner image if a new file is selected
      if (bannerSelectedFile) {
        const folderStructure = `${projectName}/admin/filmBanner`;
        const formData = new FormData();
        formData.append("folderStructure", folderStructure);
        formData.append("keyName", bannerSelectedFile.name);
        formData.append("content", bannerSelectedFile);

        const uploadResponse = await dispatch(uploadImage(formData)).unwrap();

        if (!uploadResponse?.data?.status) {
          toast.error("Failed to upload banner image");
          setIsSubmitting(false);
          return;
        }

        finalBannerImagePath = uploadResponse.data.url;
      }

      if (isDramaFlow) {
        if (!finalBannerImagePath) {
          toast.error("Please upload a banner image");
          setIsSubmitting(false);
          return;
        }

        const payload = {
          bookId: bookId,
          name: name,
          type: 2,
          description: description,
          category: category,
          releaseDate: releaseDate,
          thumbnail: finalPosterImagePath,
          banner: finalBannerImagePath,
          maxAdsForFreeView: +maxAdsForFreeView,
          language: language,
        };

        const response = await dispatch(createSeriesWithEpisodes(payload)).unwrap();

        if (response?.status) {
          toast.success(response.message);
          handleCloseAds();
          dispatch(getFilmList({ page, size, search }));
          handleRedirect();
        } else {
          toast.error(response?.message || "An error occurred");
        }
        setIsSubmitting(false);
        return;
      }

      const typeNumber = type === "MOVIE" ? 1 : 2;

      let data = {};
      if (dialogueData) {
        // EDIT MODE: Add only updated fields
        if (dialogueData.name !== name) data.name = name;
        if (dialogueData.description !== description)
          data.description = description;
        if (dialogueData.categoryId !== category) data.category = category;
        if (dialogueData.type !== typeNumber) data.type = typeNumber;
        if (dialogueData.maxAdsForFreeView !== +maxAdsForFreeView)
          data.maxAdsForFreeView = +maxAdsForFreeView;
        if (posterSelectedFile) data.thumbnail = finalPosterImagePath;
        if (bannerSelectedFile) data.banner = finalBannerImagePath;
        if (dialogueData.languageId !== language) data.language = language;

        if (Object.keys(data).length === 0) {
          toast.info("No changes made");
          handleCloseAds();
          setIsSubmitting(false);
          return;
        }

        // always include ID for edit
        data.movieWebseriesId = dialogueData._id;
      } else {
        // ADD MODE: send everything
        data = {
          name,
          description,
          category,
          type: typeNumber,
          thumbnail: finalPosterImagePath,
          banner: finalBannerImagePath,
          maxAdsForFreeView: +maxAdsForFreeView,
          language: language,
        };
      }

      const action = dialogueData ? editFilmList(data) : addFilmList(data);
      const response = await dispatch(action).unwrap();

      if (response?.status) {
        toast.success(response.message);
        handleCloseAds();
        dispatch(getFilmList({ page, size, search }));
        handleRedirect();
      } else {
        toast.error(response?.message || "An error occurred");
      }
    } catch (error) {
      toast.error("An error occurred while processing your request");
      console.error("Submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
    handleCloseAds();
  };

  // Clean up preview URLs when component unmounts
  useEffect(() => {
    return () => {
      if (posterImagePreviewUrl) {
        URL.revokeObjectURL(posterImagePreviewUrl);
      }
      if (bannerImagePreviewUrl) {
        URL.revokeObjectURL(bannerImagePreviewUrl);
      }
    };
  }, [posterImagePreviewUrl, bannerImagePreviewUrl]);

  return (
    <div>
      <Modal
        open={open}
        onClose={handleCloseAds}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="model-header">
            <p className="m-0">
              {dialogueData?.isDrama ? "Add Drama" : dialogueData ? "Edit Film List" : "Add Film List"}
            </p>
          </div>
          <div className="model-body">
            {step === 1 && isDramaFlow ? (
              <div className="p-3">
                <div className="custom-input">
                  <label className="mb-2">Search Book</label>
                  <ReactSelect
                    options={searchSuggestions || []}
                    getOptionLabel={(option) => option.bookName}
                    getOptionValue={(option) => option.bookId}
                    onChange={handleBookSelect}
                    onInputChange={handleSearchChange}
                    placeholder="Search Book..."
                    isClearable={true}
                    className="basic-single"
                    classNamePrefix="select"
                  />
                </div>
              </div>
            ) : (
              <form>
                <div
                  className="row sound-add-box"
                  style={{ overflowX: "hidden" }}
                >
                  {/* {isDramaFlow && (
                    <div className="mt-3">
                      <Input
                        type="text"
                        label="Release Date"
                        value={releaseDate}
                        placeholder="Release Date"
                        disabled={true}
                      />
                    </div>
                  )} */}
                  <div className="custom-input">
                    <label className="">Type</label>
                    <div className="type-radio-group gap-3 d-flex">
                      <div>
                        <input
                          type="radio"
                          id="web_series"
                          name="type"
                          value="WEB_SERIES"
                          checked={type === "WEB_SERIES"}
                          disabled={dialogueData ? true : isDramaFlow ? true : false}
                          onChange={(e) => {
                            setType(e.target.value);
                            setErrors({ ...errors, type: "" });
                          }}
                        />
                        <label htmlFor="web_series" className="ms-2">
                          WEB SERIES
                        </label>
                      </div>
                      <div className="ms-3">
                        <input
                          type="radio"
                          id="movie"
                          name="type"
                          value="MOVIE"
                          checked={type === "MOVIE"}
                          disabled={dialogueData ? true : isDramaFlow ? true : false}
                          onChange={(e) => {
                            setType(e.target.value);
                            setErrors({ ...errors, type: "" });
                          }}
                        />
                        <label htmlFor="movie" className="ms-2">
                          MOVIE
                        </label>
                      </div>
                    </div>
                    {errors?.type && (
                      <span className="type-error">{errors.type}</span>
                    )}
                  </div>
                  <div className="mt-2 custom-input">
                    <label className="mb-2">Category</label>
                    <ReactSelect
                      options={
                        categoryOptions?.map((category) => ({
                          value: category._id,
                          label: category.name,
                        })) || []
                      }
                      value={categoryOptions?.map((category) => ({
                        value: category._id,
                        label: category.name,
                      })).find(option => option.value === category)}
                      onChange={(selectedOption) => {
                        setCategory(selectedOption ? selectedOption.value : "");
                        setErrors({ ...errors, category: "" });
                      }}
                      onInputChange={handleCategorySearchChange}
                      placeholder="Select Category..."
                      isClearable={true}
                      className="basic-single"
                      classNamePrefix="select"
                    />
                    {errors?.category && (
                      <span
                        className="error mb-2"
                        style={{ fontSize: "15px", color: "red" }}
                      >
                        {errors?.category}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 custom-input">
                    <label className="mb-2">Language</label>
                    <ReactSelect
                      options={
                        languageOptions?.map((language) => ({
                          value: language._id,
                          label: language.name,
                        })) || []
                      }
                      value={languageOptions?.map((language) => ({
                        value: language._id,
                        label: language.name,
                      })).find(option => option.value === language)}
                      onChange={(selectedOption) => {
                        setLanguage(selectedOption ? selectedOption.value : "");
                        setErrors({ ...errors, language: "" });
                      }}
                      onInputChange={handleLanguageSearchChange}
                      placeholder="Select Language..."
                      isClearable={true}
                      className="basic-single"
                      classNamePrefix="select"
                    />
                    {errors?.language && (
                      <span
                        className="error mb-2"
                        style={{ fontSize: "15px", color: "red" }}
                      >
                        {errors?.language}
                      </span>
                    )}
                  </div>
                  <div className="mt-2">
                    <Input
                      type={"text"}
                      label={"Name"}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors({ ...errors, name: "" });
                      }}
                      name={"name"}
                      value={name}
                    />
                    {errors?.name && (
                      <span
                        className="error mb-2"
                        style={{ fontSize: "15px", color: "red" }}
                      >
                        {errors?.name}
                      </span>
                    )}
                  </div>
                  <div className="mt-2">
                    <Input
                      type={"textarea"}
                      label={"Description"}
                      rows={3}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        setErrors({ ...errors, description: "" });
                      }}
                      name={"description"}
                      value={description}
                    />
                    {errors?.description && (
                      <span
                        className="error mb-2"
                        style={{ fontSize: "15px", color: "red" }}
                      >
                        {errors?.description}
                      </span>
                    )}
                  </div>
                  <div className="mt-2">
                    <Input
                      type={"number"}
                      label={"Free Episodes Available (Enter number of episodes users can watch for free.)"}
                      onChange={(e) => {
                        setMaxAdsForFreeView(e.target.value);
                        setErrors({ ...errors, maxAdsForFreeView: "" });
                      }}
                      name={"maxAdsForFreeView"}
                      value={maxAdsForFreeView}
                    />
                    {errors?.maxAdsForFreeView && (
                      <span
                        className="error mb-2"
                        style={{ fontSize: "15px", color: "red" }}
                      >
                        {errors?.maxAdsForFreeView}
                      </span>
                    )}
                  </div>
                  <div className="row">
                    <div className="mt-2 col-6">
                      <Input
                        type={"file"}
                        label={"Poster"}
                        accept={"image/*"}
                        onChange={handlePosterFileSelect}
                      />
                      <div className="col-12 d-flex justify-content-start">
                        {posterImageError ||
                          (!posterImagePath && !posterImagePreviewUrl) ? (
                          <img
                            src='/images/defaultImageGlobal.png'
                            width={100}
                            height={150}
                            alt="Fallback Poster Image"
                            style={{ objectFit: "cover" }}
                          />
                        ) : (
                          <img
                            src={posterImagePreviewUrl || posterImagePath}
                            width={100}
                            height={150}
                            alt="Poster Thumbnail"
                            style={{ objectFit: "cover" }}
                            onError={() => setPosterImageError(true)}
                          />
                        )}
                      </div>
                      {errors?.posterImage && (
                        <span
                          className="error mb-2"
                          style={{ fontSize: "15px", color: "red" }}
                        >
                          {errors?.posterImage}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 col-6">
                      <Input
                        type={"file"}
                        label={"Banner"}
                        accept={"image/*"}
                        onChange={handleBannerFileSelect}
                      />
                      <div className="col-12 d-flex justify-content-start">
                        {bannerImageError ||
                          (!bannerImagePath && !bannerImagePreviewUrl) ? (
                          <img
                            src='/images/defaultImageGlobal.png'
                            width={100}
                            height={150}
                            alt="Fallback Banner Image"
                            style={{ objectFit: "cover" }}
                          />
                        ) : (
                          <img
                            src={bannerImagePreviewUrl || bannerImagePath}
                            width={100}
                            height={150}
                            alt="Banner Thumbnail"
                            style={{ objectFit: "cover" }}
                            onError={() => setBannerImageError(true)}
                          />
                        )}
                      </div>
                      {errors?.bannerImage && (
                        <span
                          className="error mb-2"
                          style={{ fontSize: "15px", color: "red" }}
                        >
                          {errors?.bannerImage}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
          <div className="model-footer">
            <div className="m-3 d-flex justify-content-end">
              <Button
                onClick={handleCloseAds}
                btnName={"Close"}
                newClass={"close-model-btn"}
                disabled={isSubmitting}
              />
              {(!isDramaFlow || step === 2) && (
                <Button
                  onClick={handleSubmit}
                  btnName={isSubmitting ? "Submitting..." : "Submit"}
                  type={"button"}
                  newClass={"submit-btn"}
                  disabled={isSubmitting}
                  style={{
                    borderRadius: "0.5rem",
                    width: isSubmitting ? "120px" : "80px",
                    marginLeft: "10px",
                  }}
                />
              )}
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default FilmListDialogue;
