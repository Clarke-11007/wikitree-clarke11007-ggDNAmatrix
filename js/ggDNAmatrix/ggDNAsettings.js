// ggDNAsettings.js

function setActiveTab( newTab ) {
	console.log("Now must change the active tab to",newTab);
	let allTabs = ['privacy','display'];

	for (var i = 0; i < allTabs.length; i++) {
		let thisTabName = allTabs[i];
		document.getElementById(thisTabName + "-tab").classList.remove("current");
		document.getElementById(thisTabName + "-panel").style.display = "none";
	}

	document.getElementById(newTab + "-tab").classList.add("current");
	document.getElementById(newTab + "-panel").style.display = "revert";

}

function updateCurrentMatrixSettings() {
	let privacyRadioBtns = document.getElementsByName("privacySettingLiving");
	for (var i = 0; i < privacyRadioBtns.length; i++) {
		if (privacyRadioBtns[i].checked == true) {
			updatePrivacySetting(i , false);
		}
	}
	//privacyShowLivingDates
	updatePrivacySetting(5 , false);
	//privacyShowLivingPlaces
	updatePrivacySetting(6 , false);

	let displayRadioBtns = document.getElementsByName("displaySettingNames");
	for (var i = 0; i < displayRadioBtns.length; i++) {
		if (displayRadioBtns[i].checked == true) {
			updateDisplaySetting(i , false);
		}
	}
	// lastNameAllCaps
	updateDisplaySetting(3 , false);

}

function updatePrivacySetting(num , doNow = true, whichNum=0) {
  let privSettingsByNum = ['Full','First','Last','ABC',"Living", "showDates", "showPlaces"];
  
  // console.log("PRIVACY SETTING NEEDS TO BE UPDATED ! " , num, {doNow}, whichNum, "|");

  if (num < 5) {
    privacySetting = privSettingsByNum[num];
    currentMatrix.settings['LivingNames'] = privacySetting;
  } else if (num == 5) {
    privacyShowLivingDates = document.getElementById("privacyShowLivingDates").checked  ; //!privacyShowLivingDates;
    currentMatrix.settings['ShowLivingDates'] = privacyShowLivingDates;
    // console.log({privacyShowLivingDates})

  } else if (num == 6) {
     privacyShowLivingPlaces = document.getElementById("privacyShowLivingPlaces").checked ;
     currentMatrix.settings['ShowLivingPlaces'] = privacyShowLivingPlaces;     
     // console.log({privacyShowLivingPlaces})
  }

  // console.log("currentMatrix.settings:", currentMatrix.settings);

  if (doNow) {
    // document.getElementById('XTreeDIV').innerHTML = "";
    let reDrawModes = [3,4,7,8,10];
    if (reDrawModes.indexOf(currentMatrix.currentModeNum) > -1) {
      toggleMode("toggleMode" + currentMatrix.currentModeNum);
    }
  }
}

function updateDisplaySetting(num , doNow = true, whichNum=0) {
  // console.log("DISPLAY SETTING NEEDS TO BE UPDATED ! " , num, doNow, whichNum, "|",  document.getElementById("displayAllCapsLNAME").checked  );

	let dispSettingsByNum = ['LNAB','CLN','Long','CAPS'];

	if (num < 3) {
	    let dispSetting = dispSettingsByNum[num];
	    currentMatrix.settings['NameFormat'] = dispSetting;
	} else if (num == 3) {
	    let lastNameAllCaps = document.getElementById("displayAllCapsLNAME").checked;	 
	    currentMatrix.settings['LastNameAllCaps'] = lastNameAllCaps;   
	} 

	// console.log("currentMatrix.settings:", currentMatrix.settings);

  if (doNow) {
    // document.getElementById('XTreeDIV').innerHTML = "";
    let reDrawModes = [3,4,7,8,10];
    if (reDrawModes.indexOf(currentMatrix.currentModeNum) > -1) {
      toggleMode("toggleMode" + currentMatrix.currentModeNum);
    }

  }

 
}

