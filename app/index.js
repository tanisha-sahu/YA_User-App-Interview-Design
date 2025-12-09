import { ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import FeatureCards from "../components/FeatureCards";
import SectionDivider from "../components/SectionDivider";
import AstrologerList from "../components/AstrologerList";
import { Categories } from "../components/Categories";
import { OngoingChatBanner, AstroGPTBanner } from "../components/Banners";
import BottomNav from "../components/BottomNav";
import MyOrders from "../components/MyOrders";
import TopSelling from "../components/TopSelling";
export default function Home() {
  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <FeatureCards />
        <SectionDivider title="My Orders" />
        <MyOrders />
        <SectionDivider title="Popular Astrologers" />
        <AstrologerList />
        <OngoingChatBanner />
        <AstroGPTBanner />
        <SectionDivider title="Recommended for you" />
        <Categories />
        <TopSelling />
      </ScrollView>

      <BottomNav />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  scrollContent: {
    paddingBottom: 160,
  },
});
