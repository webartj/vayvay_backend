import RootLayout from "../../component/layout/Layout";
import CurrencySettings from "../../component/settings/CurrencySettings";
import SettingsLayout from "../../component/settings/SettingsLayout";

const CurrencyPage = () => {
    return <CurrencySettings />;
};

CurrencyPage.getLayout = (page) => {
    return <SettingsLayout>{page}</SettingsLayout>;
};

export default CurrencyPage;


CurrencyPage.getLayout = function getLayout(page) {
  return (
    <RootLayout>
      <SettingsLayout>{page}</SettingsLayout>
    </RootLayout>
  );
};
