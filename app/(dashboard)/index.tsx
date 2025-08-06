// import BottomNavigator from "@/components/common/navigator/bottom-navigator";
// import { useState } from "react";
// import { View } from "react-native";
// import DiscoverScreen from "./discover";
// import HomeScreen from "./home";
// import LearningsScreen from "./learnings";
// import ProfileScreen from "./profile";

// export default function Dashboard() {
//   const [selectedTab, setSelectedTab] = useState("home");

//   const renderContent = () => {
//     switch (selectedTab) {
//       case "home":
//         return <HomeScreen />;
//       case "discover":
//         return <DiscoverScreen />;
//       case "learnings":
//         return <LearningsScreen />;
//       case "profile":
//         return <ProfileScreen />;
//       default:
//         return <HomeScreen />;
//     }
//   };

//   return (
//     <View className="flex-1 bg-black ">
//       <View className="flex-1 pb-[56px]">{renderContent()}</View>

//       <BottomNavigator
//         selectedTab={selectedTab}
//         setSelectedTab={setSelectedTab}
//       />
//     </View>
//   );
// }

import BottomNavigator from "@/components/common/navigator/bottom-navigator";
import { View } from "react-native";
import { useSelector } from "react-redux";
import DiscoverScreen from "./discover";
import HomeScreen from "./home";
import LearningsScreen from "./learnings";
import ProfileScreen from "./profile";

export default function Dashboard() {
  const selectedTab = useSelector((state: any) => state.navigator.selectedTab);

  const renderContent = () => {
    switch (selectedTab) {
      case "home":
        return <HomeScreen />;
      case "discover":
        return <DiscoverScreen />;
      case "learnings":
        return <LearningsScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View className="flex-1 bg-black relative">
      {/* Content area - full screen for home, with padding for others */}
      <View className={selectedTab === "home" ? "flex-1" : "flex-1 pb-[56px]"}>
        {renderContent()}
      </View>

      {/* Bottom Navigator */}
      <View className="absolute bottom-0 left-0 right-0 z-50">
        <BottomNavigator selectedTab={selectedTab} />
      </View>
    </View>
  );
}
