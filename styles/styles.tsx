import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#63d6ed',
    paddingTop:35,
},
current:{
    flex:1,
    backgroundColor: '#9be1ef',
},
cityname:{
    flex:1,
    backgroundColor:'#5e98a8',
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center',
    padding:20,
    borderRadius:30,
},
weather:{
    flex:4,
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center',
    backgroundColor:'#74a85e',
    borderRadius:30,
},
present:{
    flex:4,
    backgroundColor:'#34b0c9',
    borderRadius:15,
    
},
allday:{
    flex:2,
    backgroundColor:'#d85b0d',
},
// --------------------------------------------------SearchScreen ---------------------------------------
search:{
    flex:1,
    backgroundColor: '#9ee4f3',
    
},
searchbar:{
    flex:2,
    backgroundColor: '#a9eaf0',
    justifyContent:'center',
    paddingHorizontal:11,
    paddingTop:15,
},
fav:{
    flex:10,
}
});

export default styles;



