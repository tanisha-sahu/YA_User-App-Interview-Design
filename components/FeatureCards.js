import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import Svg, { Rect, Defs, LinearGradient, RadialGradient, Stop, Path, Circle, G, Text as SvgText } from "react-native-svg";

const { width } = Dimensions.get("window");
const GAP = 12;
const PADDING = 16;
const CARD_WIDTH = (width - (PADDING * 2) - (GAP * 2)) / 3;


const KundaliIcon = () => (
  <Svg width={46} height={46} viewBox="0 0 46 46" fill="none">
    <G transform="translate(-32 -18) scale(1.1)">
      <Rect x={36.9331} y={21.9292} width={33.8777} height={33.8777} rx={3.50459} fill="#AA5AFF" stroke="#2B034E" strokeWidth={2.33} />
      <Path d="M37.9489 23.1214H52.1958C52.1958 23.1214 39.625 25.9648 39.625 39.0444C39.625 52.124 52.1958 54.9674 52.1958 54.9674H37.9489V39.0444V23.1214Z" fill="#F75CFF"/>
      <Rect x={35.5879} y={39.0447} width={25.8574} height={25.8574} rx={3.97187} transform="rotate(-45 35.5879 39.0447)" stroke="#2B034E" strokeWidth={1.4} />
      <Path d="M70.2266 22.5141L38.1012 55.2236" stroke="#2B034E" strokeWidth={1.6} />
      <Path d="M41.6947 24.4328C41.6947 24.4328 41.2417 24.6499 40.5443 25.3339C39.8469 26.018 39.3464 27.1909 39.3464 27.1909" stroke="white" strokeWidth={1.75} strokeLinecap="round"/>
      <Path d="M38.1013 22.5161L70.2266 55.2255" stroke="#2B034E" strokeWidth={1.4} />
      <Rect x={51.6641} y={36.6634} width={4.99987} height={4.99987} fill="#D2A5FF" stroke="#2B034E" strokeWidth={1.4} />
    </G>
  </Svg>
);

const NameIcon = () => (
  <Svg width={47} height={38} viewBox="0 0 47 38" fill="none">
    <Path d="M2.66667 2.20047L28.4792 5.70047V24.9505L23.6667 34.138L22.7917 35.9844L28.4792 35.888L15.5729 36.1067L2.66667 35.6778V2.20047Z" fill="#AA5AFF"/>
    <Rect x={0.0416565} y={2.20126} width={27.125} height={6.125} fill="#AA5AFF"/>
    <Path d="M0 1.32562L10.5 1.73727H17.5C17.5 1.73727 3.5 4.75111 3.5 18.6148C3.5 32.4785 17.5 35.4923 17.5 35.4923H3.5L0 1.32562Z" fill="#F75CFF"/>
    <Path d="M31.1757 36.3256H9.82677C6.92728 36.3256 4.57677 33.9751 4.57677 31.0756V9.92294C4.57677 9.16683 3.96382 8.55388 3.20771 8.55388C2.4516 8.55388 1.83865 7.94093 1.83865 7.18482V4.93975C1.83865 2.94372 3.45675 1.32562 5.45278 1.32562H25.9257C28.8251 1.32562 31.1757 3.67613 31.1757 6.57562V18.8256" stroke="#2B034E" strokeWidth={2.65} strokeLinecap="round"/>
    <Path d="M8.40903 17.585C8.44578 17.7362 8.49032 17.2845 8.53451 17.1353C8.82882 16.1414 9.14436 15.1502 9.4552 14.1614C9.99325 12.4497 10.6042 10.7574 11.1291 9.04241C11.3085 8.45607 11.4085 7.82425 11.56 7.22723C11.7382 6.52482 12.4391 7.69657 12.5988 7.91385C13.703 9.41593 14.3175 11.2261 14.9488 12.9605C15.2904 13.8992 15.3683 14.9263 15.8588 15.8081C16.1684 16.3648 16.4928 16.831 17.0794 17.1046C17.6333 17.3629 18.0259 14.6705 18.1015 14.3408C18.5809 12.2487 19.1584 10.0263 19.9374 8.02541C20.219 7.30192 20.3418 6.6862 21.1093 6.49967" stroke="#2B034E" strokeWidth={1.59} strokeLinecap="round"/>
    <Path d="M7.91667 24.0763H21.9167" stroke="#2B034E" strokeWidth={1.59} strokeLinecap="round"/>
    <Path d="M7.91667 30.201H21.9167" stroke="#2B034E" strokeWidth={1.59} strokeLinecap="round"/>
    <Path d="M5.83367 3.82561C5.83367 3.82561 5.35221 4.13087 4.65793 4.99514C3.96365 5.85941 3.55662 7.24834 3.55662 7.24834" stroke="white" strokeWidth={1.74} strokeLinecap="round"/>
    <Path d="M30.5967 21.2272L26.0004 30.1324L35.1178 28.6736L40.8117 27.0206C41.5888 26.795 41.4753 25.6604 40.6689 25.5932L35.8472 25.1914L42.6187 22.1596C42.991 21.9929 43.2766 21.6779 43.406 21.2909L45.59 14.7611C45.6411 14.6084 45.5274 14.4506 45.3664 14.4506C45.3417 14.4506 45.3172 14.4545 45.2937 14.4621L34.4049 17.9936C32.7589 18.5275 31.3903 19.6896 30.5967 21.2272Z" fill="#AA5AFF" stroke="#2B034E" strokeWidth={1.59} strokeLinecap="round"/>
    <Path d="M23.6667 33.8367C23.8172 32.8716 24.3574 32.1288 24.9322 31.3257C26.0716 29.7339 27.5349 28.4047 29.1767 27.2596C30.2926 26.4812 31.4352 25.8342 32.6853 25.2454" stroke="#2B034E" strokeWidth={1.59} strokeLinecap="round"/>
  </Svg>
);

const AstroIcon = () => (
  <Svg width={52} height={51} viewBox="0 0 52 51" fill="none">
    <Circle cx={22.6648} cy={24.1989} r={19.0131} fill="#AA5AFF"/>
    <Path d="M44.3132 32.8846C44.5235 32.3769 44.7093 31.8653 44.8737 31.3514C40.9496 38.83 28.2907 43.1198 20.219 39.8812C11.6745 36.4529 7.57147 26.8561 11.0546 18.4462C14.3451 10.5016 26.7404 5.59519 34.9165 8.06216C34.4283 7.81846 33.9267 7.59167 33.4108 7.3847C23.246 3.30627 11.6465 8.11049 7.50281 18.1153C3.3591 28.1202 8.24025 39.5368 18.4052 43.6153C28.5702 47.6936 40.1695 42.8894 44.3132 32.8846Z" fill="#F75CFF"/>
    <Circle cx={21.8006} cy={25.0628} r={20.2316} stroke="#2B034E" strokeWidth={2.74} />
    <Circle cx={36.9246} cy={10.8028} r={2.94703} fill="#E9CDFF" stroke="#2B034E" strokeWidth={1.88} />
    <Circle cx={6.67651} cy={39.3224} r={2.94703} fill="#E9CDFF" stroke="#2B034E" strokeWidth={1.88} />
    <Circle cx={21.8006} cy={25.0634} r={13.8416} stroke="#2B034E" strokeWidth={1.7} />
    <Circle cx={10.7816} cy={16.4942} r={2.00641} fill="#E9CDFF" stroke="#2B034E" strokeWidth={1.7} />
    <Circle cx={29.5547} cy={36.8981} r={2.00641} fill="#E9CDFF" stroke="#2B034E" strokeWidth={1.7} />
    <Path d="M22.4268 21.7897L22.6847 22.9294L23.6729 22.3054L26.0763 20.7868L24.5587 23.1911L23.9347 24.1794L25.0753 24.4372L27.8477 25.0632L25.0753 25.6901L23.9347 25.9479L24.5587 26.9362L26.0763 29.3395L23.6729 27.822L22.6847 27.1979L22.4268 28.3386L21.7999 31.111L21.1739 28.3386L20.9161 27.1979L19.9278 27.822L17.5235 29.3395L19.0421 26.9362L19.6661 25.9479L18.5265 25.6901L15.752 25.0632L18.5265 24.4372L19.6661 24.1794L19.0421 23.1911L17.5235 20.7868L19.9278 22.3054L20.9161 22.9294L21.1739 21.7897L21.7999 19.0153L22.4268 21.7897Z" fill="#D2A5FF" stroke="#2B034E" strokeWidth={1.65} />
    <Path d="M19.6659 8.30962C19.6659 8.30962 19.0771 8.2562 17.96 8.52781C16.8428 8.79943 15.6301 9.68396 15.6301 9.68396" stroke="white" strokeWidth={1.8} strokeLinecap="round"/>
  </Svg>
);

const CelebrityToggle = () => (
  <View style={styles.toggleContainer}>
    <Svg width={85} height={49} viewBox="0 0 85 49">
      <Defs>
        <RadialGradient id="gradToggle" cx={0} cy={0} r={1} gradientTransform="matrix(-81 23.375 -55.6875 -159.611 85 4.95832)" gradientUnits="userSpaceOnUse">
          <Stop offset={0} stopColor="#2F034E"/>
          <Stop offset={0.535} stopColor="#13034E"/>
          <Stop offset={1} stopColor="#250032"/>
        </RadialGradient>
      </Defs>
      <Rect x={4} width={81} height={34} rx={17} fill="url(#gradToggle)"/>
      <Circle cx={20} cy={17} r={11} fill="white"/>
      <SvgText x={38} y={15} fill="white" fontSize={8} fontWeight="bold" fontFamily="System">Celebrity</SvgText>
      <SvgText x={38} y={25} fill="white" fontSize={8} fontWeight="bold" fontFamily="System">Mode Off</SvgText>
    </Svg>
  </View>
);

const FeatureCard = ({ title, subTitle, IconComponent }) => (
  <TouchableOpacity style={[styles.cardWrapper, { width: CARD_WIDTH }]} activeOpacity={0.9}>
    <View style={[styles.cardBg, { width: CARD_WIDTH }]}>
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="cardGrad" x1={54} y1={0} x2={54} y2={76} gradientUnits="userSpaceOnUse">
            <Stop offset={0} stopColor="#8413FD" stopOpacity={0}/>
            <Stop offset={0.49} stopColor="#D887FE" stopOpacity={0.26}/>
            <Stop offset={1} stopColor="white"/>
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" rx={6} fill="url(#cardGrad)" />
      </Svg>
      
      <View style={styles.iconContainer}>
        <IconComponent />
      </View>
    </View>

    <View style={styles.textContainer}>
      <Text style={styles.mainTitle}>{title}</Text>
      <Text style={styles.subTitle}>{subTitle}</Text>
    </View>
  </TouchableOpacity>
);

const FeatureCards = () => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.prompt}>
          Schedule a session with our{"\n"}celebrity astrologers.....
        </Text>
        <CelebrityToggle />
      </View>

      <View style={styles.cardsRow}>
        <FeatureCard 
          title="Kundali" 
          subTitle="Matchmaking" 
          IconComponent={KundaliIcon} 
        />
        <FeatureCard 
          title="Name" 
          subTitle="Suggestions" 
          IconComponent={NameIcon} 
        />
        <FeatureCard 
          title="Astro" 
          subTitle="GPT" 
          IconComponent={AstroIcon} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  prompt: {
    flex: 1,
    color: "#000",
    fontSize: 20, 
    fontWeight: "700", 
    lineHeight: 28,
    marginRight: 5,
    marginTop: 0,
  },
  toggleContainer: {
    width: 90,
    height: 40,
    marginTop: 0,
  },
  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardWrapper: {
    alignItems: "center",
  },
  cardBg: {
    height: 85,
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  textContainer: {
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 15,
    color: "#000",
    fontWeight: "700",
    marginBottom: 2,
  },
  subTitle: {
    fontSize: 13,
    color: "#333", 
    fontWeight: "300",
  },
});

export default FeatureCards;