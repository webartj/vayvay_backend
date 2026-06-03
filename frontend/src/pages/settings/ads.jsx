import React from "react";
import RootLayout from "../../component/layout/Layout";
import SettingsLayout from "../../component/settings/SettingsLayout";
import AdsSettings from "../../component/settings/AdsSettings";

const Ads = () => {
  return <AdsSettings />;
};

export default Ads;

Ads.getLayout = function getLayout(page) {
  return (
    <RootLayout>
      <SettingsLayout>{page}</SettingsLayout>
    </RootLayout>
  );
};