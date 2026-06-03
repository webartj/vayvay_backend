import React from "react";
import SettingsLayout from "../../component/settings/SettingsLayout";
import RootLayout from "../../component/layout/Layout";
import GlobalSettings from "../../component/settings/GlobalSettings";

const SettingsPage = () => {
   return <GlobalSettings />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page) {
  return (
    <RootLayout>
      <SettingsLayout>{page}</SettingsLayout>
    </RootLayout>
  );
};