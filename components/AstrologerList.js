import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";

const StarIcon = () => (
  <Svg width="14" height="14" viewBox="0 0 12 12" fill="none">
    <Path d="M6 0L7.6 4H12L8.5 6.5L9.8 10.5L6 8L2.2 10.5L3.5 6.5L0 4H4.4L6 0Z" fill="#FACC15" />
  </Svg>
);

const LanguageIcon = () => (
  <Svg width="14" height="14" viewBox="0 0 13 14" fill="none">
    <Path d="M7.42128 7.23034L6.43956 5.73013C6.38391 5.64403 6.35814 5.54031 6.36799 5.43869C6.40984 4.99667 6.38391 4.55853 6.29052 4.13397C6.27263 4.05578 6.28657 3.97758 6.32827 3.9052C6.59466 3.45527 6.58465 2.8979 6.30644 2.45185C5.63674 1.38979 4.53782 0.613193 3.21223 0.2631C2.23642 0.00687284 1.2547 -0.0635636 0.294957 0.0577602C0.110135 0.0811892 -0.0210137 0.247431 0.0027903 0.429342C0.0265942 0.611253 0.195496 0.740337 0.380318 0.716908C1.2547 0.607373 2.14909 0.67199 3.03938 0.906579C4.19789 1.21175 5.15581 1.88463 5.73408 2.80195C5.88312 3.04056 5.88706 3.33604 5.74606 3.57257C5.61885 3.78582 5.57913 4.03623 5.6328 4.27678C5.71225 4.63479 5.73408 5.00443 5.69633 5.37795C5.67252 5.62642 5.73605 5.88071 5.87327 6.09202L6.85499 7.59222C6.89274 7.64893 6.89865 7.71937 6.87076 7.77801C6.84301 7.83666 6.7854 7.8777 6.71777 7.88755C6.58071 7.90516 6.44956 7.90904 6.32827 7.8974C6.3263 7.8974 6.3263 7.8974 6.32433 7.8974C6.31644 7.8974 6.31038 7.8974 6.30249 7.8974C6.29855 7.8974 6.29249 7.8974 6.28855 7.8974C6.28263 7.8974 6.27657 7.8974 6.27263 7.89934C6.26671 7.89934 6.2608 7.89934 6.25473 7.90128C6.25079 7.90128 6.24685 7.90322 6.24291 7.90322C6.23487 7.90516 6.22699 7.90516 6.22092 7.9071C6.21895 7.9071 6.21895 7.9071 6.21698 7.9071C6.21501 7.9071 6.21304 7.90904 6.21107 7.90904C6.20303 7.91098 6.19515 7.91292 6.18924 7.91486C6.18514 7.91695 6.1812 7.91695 6.17726 7.91889C6.17135 7.92083 6.16528 7.92471 6.15937 7.92665C6.15543 7.92859 6.14951 7.93053 6.14542 7.93247C6.13951 7.93456 6.13556 7.93844 6.1295 7.94038C6.12359 7.94232 6.11964 7.9462 6.1157 7.95008C6.11161 7.95216 6.10767 7.95604 6.10372 7.95798C6.09978 7.96186 6.09387 7.96574 6.08978 7.96768C6.08583 7.97171 6.08189 7.97365 6.07795 7.97753C6.07386 7.98141 6.06991 7.98529 6.06597 7.98932C6.06203 7.9932 6.05809 7.99708 6.05399 8.00096C6.05005 8.00484 6.04611 8.00887 6.04414 8.01275C6.0402 8.01663 6.0361 8.02051 6.03413 8.02648C6.03216 8.03036 6.02822 8.03424 6.02625 8.03812C6.02231 8.04409 6.01821 8.04797 6.01624 8.05379C6.01427 8.05767 6.0123 8.0617 6.01033 8.06558C6.00639 8.0714 6.00441 8.07722 6.00032 8.08319C5.99835 8.08707 5.99638 8.09095 5.99441 8.09483C5.99244 8.1008 5.98849 8.10662 5.98652 8.11244C5.98455 8.11647 5.98258 8.12229 5.98046 8.12617C5.97849 8.13199 5.97652 8.13602 5.97652 8.14184C5.97455 8.14766 5.97258 8.15362 5.97258 8.15944C5.97258 8.16332 5.9706 8.1672 5.9706 8.17317C5.96863 8.18093 5.96863 8.18675 5.96666 8.19466C5.96666 8.1966 5.96666 8.20048 5.96469 8.20242V8.2063V8.22794V8.24152C5.96469 8.24749 5.96469 8.25331 5.96666 8.25913C5.96666 8.2651 5.96666 8.27092 5.96863 8.27674C5.96863 8.28077 5.9706 8.28465 5.9706 8.29047C5.97258 8.29823 5.97258 8.3042 5.97455 8.31002V8.3139L6.10964 8.84799C6.10964 8.85187 6.11161 8.85381 6.11161 8.85769C6.11161 8.85963 6.11161 8.86157 6.11373 8.86351C6.13754 8.93992 6.10175 9.01811 6.03019 9.05139C6.02822 9.05139 6.02625 9.05333 6.02625 9.05333C6.02033 9.05527 6.01427 9.05915 6.00836 9.06303C6.00442 9.06512 5.99835 9.069 5.99441 9.07094C5.99047 9.07288 5.98652 9.07676 5.98046 9.08064C5.97455 9.08467 5.9706 9.08855 5.96469 9.09243C5.96257 9.09437 5.9606 9.09437 5.9606 9.09631C5.95863 9.09825 5.95666 9.10019 5.95468 9.10228C5.94877 9.10616 5.94468 9.11198 5.93876 9.11586C5.93482 9.11989 5.93285 9.12183 5.92891 9.12571C5.92482 9.12959 5.92087 9.13541 5.91693 9.13944C5.91299 9.14332 5.91102 9.1472 5.90692 9.15108C5.90298 9.15496 5.90101 9.15899 5.89707 9.16481C5.89313 9.16869 5.89116 9.17465 5.88706 9.17853C5.88509 9.18242 5.88312 9.18629 5.87918 9.19017C5.87524 9.19614 5.87327 9.20196 5.87129 9.20584C5.86917 9.20972 5.8672 9.21375 5.86523 9.21763C5.86326 9.22345 5.86129 9.22942 5.85735 9.23524C5.85537 9.23912 5.8534 9.243 5.8534 9.24897C5.85128 9.25479 5.84931 9.26061 5.84734 9.26449C5.84537 9.27046 5.84537 9.27434 5.8434 9.28016C5.84143 9.28613 5.84143 9.29001 5.83946 9.29583C5.83946 9.30165 5.83748 9.30762 5.83748 9.31344C5.83748 9.31732 5.83551 9.32329 5.83551 9.32717V9.34478V9.35851V9.37611C5.83551 9.37999 5.83551 9.38581 5.83748 9.3897C5.83748 9.39566 5.83946 9.40148 5.83946 9.4073C5.83946 9.41327 5.84143 9.41715 5.8434 9.42297C5.84537 9.42879 5.84537 9.43282 5.84734 9.43864C5.84931 9.44446 5.85128 9.45043 5.8534 9.45625C5.85537 9.46013 5.85537 9.46401 5.85735 9.46804C5.85932 9.47386 5.86326 9.48162 5.86523 9.48759C5.8672 9.48953 5.8672 9.49147 5.8672 9.49341C5.86917 9.49535 5.86917 9.49729 5.87129 9.49923C5.87327 9.50326 5.87524 9.50714 5.87721 9.50908C5.88115 9.51684 5.88509 9.52281 5.89116 9.53057C5.89116 9.53251 5.89313 9.53251 5.89313 9.53445C5.89904 9.5443 5.90495 9.55206 5.91299 9.55997C5.91299 9.55997 5.91299 9.56191 5.91496 9.56191C6.01033 9.67532 5.99835 9.83574 5.88903 9.93349C5.73999 10.0665 5.6566 10.266 5.66646 10.4636C5.68238 10.7608 5.54926 11.0464 5.30879 11.2284C5.06833 11.4122 4.75039 11.467 4.46231 11.375L4.23959 11.3066C3.97335 11.2245 3.68118 11.2578 3.43874 11.3965C3.19434 11.5355 3.01952 11.7702 2.95979 12.0381C2.88625 12.3647 2.86851 12.7013 2.90414 13.0376C2.91218 13.1375 2.90824 13.2371 2.89034 13.3329C2.88837 13.3329 2.88837 13.335 2.88625 13.335L0.533451 12.6014C0.354543 12.5467 0.165779 12.6426 0.110135 12.8185C0.0544918 12.9946 0.15183 13.1804 0.330739 13.2352L2.6896 13.9706C2.69749 13.9725 2.70552 13.9746 2.71341 13.9766C2.77102 13.9922 2.82864 14 2.88837 14C3.01149 14 3.13278 13.9667 3.2421 13.9023C3.40903 13.8044 3.52229 13.6401 3.55807 13.4523C3.58581 13.2998 3.59385 13.1413 3.5799 12.9828C3.5799 12.9809 3.5799 12.9809 3.5799 12.979C3.5799 12.977 3.5799 12.977 3.5799 12.9751C3.55003 12.709 3.56398 12.4431 3.6216 12.1848C3.64146 12.0988 3.69907 12.0226 3.78064 11.9755C3.86206 11.9285 3.95349 11.9188 4.04097 11.9461L4.26157 12.0146H4.26354C4.42244 12.0636 4.58543 12.089 4.74842 12.089C5.0982 12.089 5.44191 11.9755 5.7262 11.7604C6.14148 11.4455 6.37209 10.9506 6.34616 10.4362C6.34616 10.4343 6.34813 10.4322 6.34813 10.4322C6.63439 10.176 6.72581 9.78485 6.60846 9.44252C6.78145 9.23912 6.84695 8.96141 6.76948 8.69145L6.73764 8.56431C6.76356 8.56236 6.78934 8.55849 6.81511 8.5546C7.11334 8.51536 7.36761 8.33345 7.49284 8.06558C7.6061 7.7898 7.58427 7.48075 7.42128 7.23034C7.42128 7.23228 7.42128 7.23228 7.42128 7.23034Z" fill="#333333"/>
    <Path d="M8.4843 7.97366C8.55389 7.97366 8.62348 7.95217 8.68504 7.90904L11.9204 5.56972C12.0714 5.46018 12.1033 5.2529 11.992 5.10412C11.8807 4.95549 11.6699 4.9243 11.5189 5.03383L8.28568 7.37316C8.13467 7.48269 8.10283 7.68997 8.21411 7.83861C8.27961 7.92665 8.38105 7.97366 8.4843 7.97366Z" fill="#333333"/>
    <Path d="M12.3098 9.01617H9.0626C8.8758 9.01617 8.72464 9.16481 8.72464 9.34866C8.72464 9.53251 8.8758 9.68114 9.0626 9.68114H12.3098C12.4966 9.68114 12.6476 9.53251 12.6476 9.34866C12.6476 9.16481 12.4966 9.01617 12.3098 9.01617Z" fill="#333333"/>
    <Path d="M11.8986 13.1512L8.68699 10.7845C8.53795 10.675 8.32539 10.7042 8.2141 10.8509C8.10281 10.9976 8.13268 11.207 8.28172 11.3165L11.4931 13.6833C11.5547 13.7282 11.6243 13.7497 11.6958 13.7497C11.7991 13.7497 11.9005 13.7029 11.966 13.6168C12.0793 13.4681 12.0476 13.2607 11.8986 13.1512Z" fill="#333333"/>
  </Svg>
);

const OngoingChatOverlay = () => (
  <View style={styles.ongoingOverlay}>
    <View style={styles.ongoingHeader}>
      <View style={styles.ongoingLeft}>
        <Text style={styles.ongoingLabel}>Ongoing chat with</Text>
        <View style={styles.ongoingNameRow}>
          <Image 
            source={{ uri: "https://api.builder.io/api/v1/image/assets/TEMP/009b69c8a1a3dad454fd357f54b26b25dc04d435?width=38" }} 
            style={styles.ongoingAvatar} 
          />
          <Text style={styles.ongoingName}>Girinath</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.resumeBtn}>
        <Text style={styles.resumeBtnText}>Resume Chat</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const AstrologerCard = ({
  name,
  rating,
  expertise,
  price,
  image,
  languages,
  status,
  color,
  hasOverlay = false, 
}) => (
  <View style={[styles.cardContainer, hasOverlay && { marginTop: 30 }]}>

    {/* 2. MAIN CARD CONTENT */}
    <View style={[styles.cardBase, styles.cardBaseWithOverlay]}>
      <Image source={{ uri: image }} style={styles.photo} />
      
      <View style={styles.info}>
        {/* Name Row */}
        <View style={styles.headerRow}>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.ratingContainer}>
            <StarIcon />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
        </View>

        {/* Expertise */}
        <Text style={styles.expertise}>{expertise}</Text>

        {/* Price Row (Border Top) */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>{price}</Text>
          <Text style={[styles.status, status === "AVAILABLE" ? styles.green : styles.blue]}>
            {status}
          </Text>
        </View>

        {/* Language Row */}
        <View style={styles.languageRow}>
          <LanguageIcon />
          <Text style={styles.languages}>{languages}</Text>
        </View>
      </View>

      {/* Action Button (Absolute Bottom Left) */}
      <TouchableOpacity 
        style={[
          styles.actionBtn, 
          color === 'orange' ? styles.btnOrange : styles.btnPurple
        ]}
      >
        <Text style={styles.btnText}>Chat / Call</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const AstrologerList = () => {
  return (
    <View style={styles.container}>
      
      {/* 1. Pandit Girinath (With Overlay) */}
      <AstrologerCard
        name="Pandit Girinath"
        rating="4.2"
        expertise="Prashna, Vastu, Vedic"
        price="₹34/min"
        status="AVAILABLE"
        color="orange"
        languages="Hindi, English, Sanskrit"
        image="https://api.builder.io/api/v1/image/assets/TEMP/009b69c8a1a3dad454fd357f54b26b25dc04d435?width=198"
        hasOverlay={true} 
      />

      {/* 2. Venkatraman */}
      <AstrologerCard
        name="Venkatraman"
        rating="4.2"
        expertise="Prashna, Vastu, Vedic"
        price="₹82/min"
        status="AVAILABLE"
        color="purple"
        languages="Hindi, English, Sanskrit"
        image="https://api.builder.io/api/v1/image/assets/TEMP/af4cb50e0d1aadbd7e1ff502d3f59cf701634bfe?width=198"
      />

      {/* 3. Pandit Omshankar */}
      <AstrologerCard
        name="Pandit Omshankar"
        rating="4.2"
        expertise="Prashna, Vastu, Vedic"
        price="₹54/min"
        status="WAIT ~ 3 MINS"
        color="purple"
        languages="Tamil, English, Sanskrit"
        image="https://api.builder.io/api/v1/image/assets/TEMP/4fb7ddf0b096a1c985d1f84a0d420e3d39ff0bc5?width=198"
      />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 0,
    gap: 16,
  },
  cardContainer: {
    position: 'relative',
    backgroundColor: '#FDF2F8',
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
  },
  cardBase: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    minHeight: 145, 
  },
  
  photo: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000',
  },
  expertise: {
    fontSize: 12,
    color: '#666',
    fontWeight: '400',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 8,
    marginBottom: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4A0428',
  },
  status: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  green: { color: '#16A34A' },
  blue: { color: '#2563EB' },
  
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  languages: {
    fontSize: 11,
    color: '#444',
  },
  
  actionBtn: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingVertical: 8,
    paddingHorizontal: 0,
    borderRadius: 6,
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnOrange: {
    backgroundColor: '#F59E0B', 
  },
  btnPurple: {
    backgroundColor: '#8B5CF6', 
  },
  btnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },

  ongoingOverlay: {
    position: 'absolute',
    top: 25,
    left: 0,
    right: 0,
    backgroundColor: '#4C0070',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    zIndex: 10, 
    marginHorizontal: 0,
    height: 60,
    justifyContent: 'center',
  },
  ongoingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ongoingLeft: {
    flexDirection: 'column',
  },
  ongoingLabel: {
    color: '#E9D5FF', 
    fontSize: 11,
    marginBottom: 2,
  },
  ongoingNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ongoingAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFF',
  },
  ongoingName: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  resumeBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  resumeBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default AstrologerList;