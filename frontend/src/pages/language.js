import { useDispatch, useSelector } from "react-redux";
import RootLayout from "../component/layout/Layout";
import { useState } from "react";
import LanguageDialogue from "../component/language/LanguageDialogue";
import UploadCSVDialogue from "../component/language/UploadCSVDialogue";
import TranslationInfoDialogue from "../component/language/TranslationInfoDialogue";
import LanguageTable from "../component/language/LanguageTable";

const Language = () => {
    const { dialogueType } = useSelector((state) => state.dialogue);

    return (
        <div className="userPage">
            <LanguageTable />
            {dialogueType === "language" && <LanguageDialogue />}
            {dialogueType === "uploadCSV" && <UploadCSVDialogue />}
            {dialogueType === "translationInfo" && <TranslationInfoDialogue />}
        </div>
    );
};

Language.getLayout = function getLayout(page) {
    return <RootLayout>{page}</RootLayout>;
};

export default Language;
