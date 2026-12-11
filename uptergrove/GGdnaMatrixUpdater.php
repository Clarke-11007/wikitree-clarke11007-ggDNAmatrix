<?php


// ==============================================
// GG DNA Matrix App - Database Access helper program 
// ==============================================
// for updating the data files that track GG DNA Matrix contents and users who are taking part in the GG DNA Matrix Challenge

// App idea by Greg Clarke
// Programmed by Greg Clarke

/* 		Input - action: 'Add'/'Sub' / AddBox / SubBox
				ID: 	WikiTree Profile ID / Box #

 		Output - Updates the file:
 									mysteryBoxData.json

*/ 				



session_start();
$_SESSION['app'] = "WikiTree"; // say something to initialize session
date_default_timezone_set('UTC');

// =========
// CONSTANTS
// =========


// =========
// VARIABLES
// =========


	// $v = verbose .... only show human readable statements if $v > ""
	if (isset($_GET['v'])) {
		$v = $_GET['v'];	
	} else {
		$v = '';
	}

	if ($v > "") {
		$verbose = true;
	} else {
		$verbose = false;
	}


	if (isset($_GET['action'])) {
		$action = $_GET['action'];	
	} else {
		$action = 'Add';
	}

	if (isset($_GET['ID'])) {
		$ID = $_GET['ID'];	
	} else {
		$ID = 'Clarke-ABCDEF';
	}

	if (isset($_GET['mID'])) {
		$mID = $_GET['mID'];	
	} else {
		$mID = -1;
	}

	if (isset($_GET['tID'])) {
		$tID = $_GET['tID'];	
	} else {
		$tID = -1;
	}

	if (isset($_GET['tID2'])) {
		$tID2 = $_GET['tID2'];	
	} else {
		$tID2 = -1;
	}

	if (isset($_GET['aID'])) {
		$aID = $_GET['aID'];	
	} else {
		$aID = -1;
	}

	if (isset($_GET['oID'])) {
		$oID = $_GET['oID'];	
	} else {
		$oID = -1;
	}

	if (isset($_GET['WTID'])) {
		$WTID = $_GET['WTID'];	
	} else {
		$WTID = -1;
	}

	if (isset($_GET['WTNum'])) {
		$WTNum = $_GET['WTNum'];	
	} else {
		$WTNum = -1;
	}

	if (isset($_GET['name'])) {
		$name = $_GET['name'];	
	} else {
		$name = -1;
	}

	if (isset($_GET['type'])) {
		$type = $_GET['type'];	
	} else {
		$type = -1;
	}

	if (isset($_GET['tbl'])) {
		$tbl = $_GET['tbl'];	
	} else {
		$tbl = -1;
	}

	if (isset($_GET['box'])) {
		$box = $_GET['box'];	
	} else {
		$box = -1;
	}

	if (isset($_GET['value'])) {
		$value = $_GET['value'];	
	} else {
		$value = -1;
	}


	if (isset($_GET['adminWTNum'])) {
		$adminWTNum = $_GET['adminWTNum'];	
	} else {
		$adminWTNum = -1;
	}



// REQUIRED Header to allow access from the APPS directory of WikiTree (from standalone apps) 
header("Access-Control-Allow-Origin: https://apps.wikitree.com");


// =========
// FUNCTIONS
// =========


	// GENERIC FUNCTIONS - for Access to DB / Utilities / Debugging
	// =================

		function connectToDatabase (){
			$servername = "sql5c0f.megasqlservers.com";
			$username = "uptergrove440852";
			$password = "W1k1ttr33";
			$dbname = "GGdnaMatrix_uptergrove440852";
			$conn = new mysqli($servername, $username, $password, $dbname);

			if ($conn->connect_error) {
			    die("Connection failed: " . $conn->connect_error);
			}

			return $conn;
		}


		function updateUpdateDate($ID){
			global $verbose;
			$conn = connectToDatabase();
			if ($verbose)  echo "<BR>update Update Date";

			$sql1 = "SELECT matrixLastUpdated FROM matrix WHERE matrixID = " .  $ID .  " ;";
			if ($verbose)  echo "<BR/>" .  $sql1;
			$row1 = $conn->query($sql1)->fetch_assoc();

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');
			$sql2 = "UPDATE matrix SET matrixPrevUpdated = '" . $row1['matrixLastUpdated'] . "' , matrixLastUpdated = '" . $timeUpdate . "' WHERE matrixID = " .  $ID .  " ;";
			if ($verbose)  echo "<BR/>" . $sql2;
			$result = $conn->query($sql2);	
		}


		function listAllContentsOfTable ( $tblName ){
			global $verbose;

			$conn = connectToDatabase();

			$sql = "SELECT * FROM $tblName ;";
			$result = $conn->query($sql);

			if ($verbose) echo "<H2>" . $tblName . "</H2>";

			if ($result->num_rows > 0) {
			    if ($verbose) echo "<table border='1'><tr>";
			    while ($fieldinfo = $result->fetch_field()) {
			        if ($verbose) echo "<th>" . $fieldinfo->name . "</th>";
			    }
			    if ($verbose) echo "</tr>";

			    while ($row = $result->fetch_assoc()) {
			        if ($verbose) echo "<tr>";
			        foreach ($row as $value) {
			            if ($verbose) echo "<td>" . $value . "</td>";
			        }
			        if ($verbose) echo "</tr>";
			    }
			    if ($verbose) echo "</table>";
			} else {
			    if ($verbose) echo "0 results";
			}

			$conn->close();
		}

		function logActivity($mID, $adminID, $type, $details, $doUpdateDate = false) {
			// 1	logID Primary	bigint			No	None		AUTO_INCREMENT	Change Change	Drop Drop	
			// 2	logMatrixID	int			No	None			Change Change	Drop Drop	
			// 3	logTime	timestamp			No	None			Change Change	Drop Drop	
			// 4	logAdminID	int			No	None			Change Change	Drop Drop	
			// 5	logChangeType	varchar(100)	utf8mb4_0900_ai_ci		No	None			Change Change	Drop Drop	
			// 6	logDetails

			global $verbose;
			$conn = connectToDatabase();
			if ($verbose)  echo "<BR>LOG Activity<BR>" . $type . "<BR>" . $details;

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$details = str_replace("'","\'",  $details);

			$sql = "INSERT INTO log (logMatrixID, logAdminID, logChangeType, logDetails, logTime) VALUES (" . $mID . "," .  $adminID . ",'" .  $type . "','" . $details . "','". $timeUpdate . "');";

			if ($verbose)  echo "<BR>" . $sql;
			$result = $conn->query($sql);	

			if ($doUpdateDate == true) {
				updateUpdateDate($mID);
			}
		}


		function viewLog ( $mID ){
			global $verbose;

			$conn = connectToDatabase();
			$returnObject = array( "numEntries" => 0, "logEntries" => []);
			if ($verbose) echo "<H2>LOG of Activity for Matrix # " . $mID . "</H2>";

			$sql = "SELECT * FROM log WHERE logMatrixID = $mID ORDER BY logTime DESC ;";
			$result = $conn->query($sql);

			if ($verbose) echo "<BR>" . $result->num_rows . " rows <BR>";
			if ($result) {
				// ADD all the BOX NUMs to the BOX LIST array
			   while( $row = $result->fetch_assoc()){
			   	    
			   	    $returnObject['logEntries'][] = $row;
			   	    $returnObject['numEntries']++;
			   	}
			}

			
			$conn->close();
			
			echo json_encode($returnObject);
		}

	// PRIMARY FUNCTION - STARTS EVERYTHING - gets list of all GG DNA Matrixes that user has access to
	// =================

		function getMatrixesOfAdmin ( $WTID ){
			global $verbose;

			$conn = connectToDatabase();
			$returnObject = array( "numMatrixes" => 0, "matrixList" => [], "roleCount" => []);
			if ($verbose) echo "<H2>Matrixes connected to " . $WTID . "</H2>";

			$sql = "SELECT * FROM matrix INNER JOIN admin ON matrix.matrixID = admin.adminMatrixID WHERE adminWTID =  '$WTID' ORDER BY matrixName;";
			if ($verbose) echo "<BR>" . $sql . "<BR>";
			$result = $conn->query($sql);

			if ($verbose) echo "<BR>" . $result->num_rows . " rows <BR>";
			if ($result) {
				// ADD all the BOX NUMs to the BOX LIST array
			   while( $row = $result->fetch_assoc()){
			   	    
			   	    $returnObject['matrixList'][] = $row;
			   	    $returnObject['numMatrixes']++;
			   	}


			} else {
			    // echo "0";
			}

			$sql2 = "SELECT adminRole, COUNT(adminRole) as Count FROM admin WHERE adminWTID =  '$WTID' GROUP BY adminRole";
			if ($verbose) echo "<BR>" . $sql2 . "<BR>";
			$result2 = $conn->query($sql2);

			if ($verbose) echo "<BR>" . $result2->num_rows . " rows <BR>";
			if ($result2) {
				// ADD all the BOX NUMs to the BOX LIST array
			   while( $row2 = $result2->fetch_assoc()){	   	    
			   	    $returnObject['roleCount'][] = $row2;	   	    
			   	}


			} else {
			    // echo "0";
			}


			echo json_encode($returnObject);
		}



	// MATRIX FUNCTIONS - for creating, updating, retrieving GG DNA Matrix details and settings
	// =================
		function insertNewMatrix ( $WTID, $name ){
			global $verbose;
			if ($verbose) echo "<BR>" . "insertNewMatrix" . "<BR>";

			// 		"WTID=Clarke-11007",
		    //     "name=" + currentMatrix.name, 
		    //     "shortName=" + currentMatrix.shortName, 
		    //     "creatorName=" + currentMatrix.creatorName, 
		    //     "creatorWTID=" + currentUserWikiTreeProfile.Name, 
		    //     "creatorWTNum=" + currentUserWikiTreeProfile.Id, 
		    //     "isPublic=" + currentMatrix.isPublic, 
		    //     "autoJoin=" + currentMatrix.autoJoin, 
		    //     "settings=privacy:" + currentMatrix.privacySetting, 
		    //     "firstTester=" + currentMatrix.firstTester, 
		    //     "description=" + currentMatrix.description, 

			$conn = connectToDatabase();

			$shortName = str_replace("'","\\'", ($_GET['shortName']));
			$creatorWTNum = str_replace("'","\\'", $_GET['creatorWTNum']);
			$creatorName = $_GET['creatorName'];
			$isPublic = $_GET['isPublic'];
			$autoJoin = $_GET['autoJoin'];
			$settings = $_GET['settings'];
			$firstTester = $_GET['firstTester'];
			$description = str_replace("'","\'", ($_GET['description']));
			$name = str_replace("'","\'", ($_GET['name']));

			if ($verbose) echo "<BR>" . $settings . "<BR>";

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";

			$sql = "INSERT INTO matrix (matrixName, matrixShortName, matrixCreatorWTID, matrixCreatorWTNum, matrixCreatorName, matrixSettings, matrixLastUpdated, matrixIsPublic, matrixAutoJoin   , matrixDescription) VALUES ('$name', '$shortName', '$WTID', $creatorWTNum, '$creatorName', '$settings', '$timeUpdate', $isPublic, $autoJoin, '$description') ;";

			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);

			$sql2 = "SELECT matrixID FROM matrix WHERE matrixCreatorWTNum = " . $creatorWTNum . " ORDER BY matrixID DESC;";

			if ($verbose) echo "<BR>" . $sql2 . "<BR>";

			$row2 = $conn->query($sql2)->fetch_assoc();

			if ($verbose) echo "<BR>" . $row2['matrixID'] . "<BR>";

			addNewAdmin($row2['matrixID'], $WTID, $creatorWTNum, $creatorName, "owner", "view:all");

			logActivity($row2['matrixID'], $creatorWTNum, 'newMatrix', 'name:' . $shortName . "`settings:" . $settings,  false);

			getMatrixesOfAdmin ( $WTID );

			// $returnObject = array();

			// INSERT INTO matrix (matrixName, matrixShortName, matrixCreatorWTID, matrixCreatorWTNum, matrixCreatorName, matrixSettings, matrixLastUpdated, matrixIsPublic, matrixAutoJoin , matrixDescription) VALUES ('Greg\'s mtDNA ancestors', 'Greg\'s mtDNA', 'Clarke-11007', 19066309, 'Greg Clarke', 'living:|dates:0|places:0', '2025-08-07 20:18:00', false, false, 'Greg\'s mtDNA ancestors A') ;
			// if ($verbose) echo "<H2>Matrixes connected to " . $WTID . "</H2>";

			// echo json_encode($returnObject);
		}

		function updateExistingMatrix ( $ID, $name ){
			global $verbose;
			if ($verbose) echo "<BR>" . "updateExistingMatrix" . "<BR>";

			// "updateExistingMatrix",
		    //   ["WTID=" + WikiTree_UserName1,
		    //     "name=" + currentMatrix.name, 
		    //     "shortName=" + currentMatrix.shortName, 
		    //     "creatorName=" + currentMatrix.creatorName,         
		    //     "isPublic=" + currentMatrix.isPublic, 
		    //     "autoJoin=" + currentMatrix.autoJoin, 
		    //     "settings=living:" + currentMatrix.privacyLiving + "|dates:0|places:0",         
		    //     "description=" +

			$conn = connectToDatabase();

			$shortName = str_replace("'","\'", ($_GET['shortName']));	
			$isPublic = $_GET['isPublic'];
			$autoJoin = $_GET['autoJoin'];
			$settings = $_GET['settings'];	
			$description = str_replace("'","\'", ($_GET['description']));
			$name = str_replace("'","\'", ($_GET['name']));

			if ($verbose) echo "<BR>" . $settings . "<BR>";

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";

			$sql = "UPDATE matrix SET matrixName = '$name', matrixShortName = '$shortName', matrixSettings = '$settings', matrixLastUpdated = '$timeUpdate', matrixIsPublic = '$isPublic', matrixAutoJoin = '$autoJoin'   , matrixDescription = '$description' WHERE matrixID = $ID ;";

			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);
			
			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'updateMatrix', 'name:' . $shortName . "`settings:" . $settings,  true);

			// $returnObject = array();

			// INSERT INTO matrix (matrixName, matrixShortName, matrixCreatorWTID, matrixCreatorWTNum, matrixCreatorName, matrixSettings, matrixLastUpdated, matrixIsPublic, matrixAutoJoin , matrixDescription) VALUES ('Greg\'s mtDNA ancestors', 'Greg\'s mtDNA', 'Clarke-11007', 19066309, 'Greg Clarke', 'living:|dates:0|places:0', '2025-08-07 20:18:00', false, false, 'Greg\'s mtDNA ancestors A') ;
			// if ($verbose) echo "<H2>Matrixes connected to " . $WTID . "</H2>";

			echo json_encode($result);
		}


		function getMatrixDetails ($ID) {
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$returnObject = array( "matrix" => "", "testerList" => [], "ancestorList" => [], "DNAmatchList" => [], "ownerList" => [], "adminList" => [], "contributorList" => [], "viewerList" => [], "testerMatchList" => [], "ancestorMatchList" => [], "numTesters" => 0, "numAncestors" => 0, "numDNAmatches" => 0, "numowners" => 0, "numadmins" => 0, "numcontributors" => 0, "numviewers" => 0);
			if ($verbose) echo "<H2>getMatrixDetails for # " . $ID . "</H2>";

			$sql1 = "SELECT * FROM matrix WHERE matrixID = " .  $ID .  " ;";
			$sql2 = "SELECT * FROM testers WHERE testerMatrixID = " .  $ID .  " ;";
			$sql3 = "SELECT * FROM ancestors WHERE ancestorMatrixID = " .  $ID .  " ;";
			$sql4 = "SELECT * FROM DNAmatches WHERE dmMatrixID = " .  $ID .  " AND (dmAmount > '' OR dmInfo > '') ;";
			$sql5 = "SELECT * FROM admin WHERE adminMatrixID = " .  $ID .  " ;";
			$sql6 = "SELECT * FROM testerMatches WHERE tmMatrixID = " .  $ID .  ";";
			$sql7 = "SELECT * FROM ancestorMatches WHERE amMatrixID = " .  $ID .  ";";

			$result1 = $conn->query($sql1);
			$result2 = $conn->query($sql2);
			$result3 = $conn->query($sql3);
			$result4 = $conn->query($sql4);
			$result5 = $conn->query($sql5);
			$result6 = $conn->query($sql6);
			$result7 = $conn->query($sql7);

			if ($result1) {
				$returnObject['matrix'] = $result1->fetch_assoc();
			}
			   	    
			if ($result2) {
				while( $row2 = $result2->fetch_assoc()){
			   	    $returnObject['testerList'][] = $row2;
			   	    $returnObject['numTesters']++;
			   	}
			}
			   	    
			   	    
			if ($result3) {
				while( $row3 = $result3->fetch_assoc()){
			   	    $returnObject['ancestorList'][] = $row3;
			   	    $returnObject['numAncestors']++;
			   	}
			}
			
			if ($result4) {
				while( $row4 = $result4->fetch_assoc()){
			   	    $returnObject['DNAmatchList'][] = $row4;
			   	    $returnObject['numDNAmatches']++;
			   	}
			}

			if ($result5) {
				while( $row5 = $result5->fetch_assoc()){
					$type = $row5['adminRole'];
			   	    $returnObject[ $type  . 'List'][] = $row5;
			   	    $returnObject['num' . $type . "s"]++;
			   	}
			}
			   	    
			if ($result6) {
				while( $row6 = $result6->fetch_assoc()){
			   	    $returnObject['testerMatchList'][] = $row6;
			   	    $returnObject['numTesterMatches']++;
			   	}
			}

			if ($result7) {
				while( $row7 = $result7->fetch_assoc()){
			   	    $returnObject['ancestorMatchList'][] = $row7;
			   	    $returnObject['numAncestorMatches']++;
			   	}
			}
			 
			$adminWTNum = $_GET['adminWTNum'];			
			logActivity($ID, $adminWTNum, 'loadMatrix', 'time:' . $timeUpdate,  false);

			echo json_encode($returnObject);
		}


		function swapAdmin4Owner(){
			global $verbose;
			if ($verbose) echo "SWAP ADMIN 4 OWNER<BR>";
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$newOwnerID = $_GET['newOwnerID'];
			$newAdminID = $_GET['newAdminID'];

			$sql0a = "SELECT adminMatrixID, adminName FROM admin WHERE  adminID = $newOwnerID; ";
			$sql0b = "SELECT adminMatrixID, adminName FROM admin WHERE  adminID = $newAdminID; ";

			$row0a = $conn->query($sql0a)->fetch_assoc();
			$row0b = $conn->query($sql0b)->fetch_assoc();

			if ($row0a['adminMatrixID'] != $row0b['adminMatrixID']) {
				exit; // not a match - not same matrix - can't swap admins from different matrixes
			}

			$sql1 = "UPDATE admin SET adminRole = 'owner' WHERE adminID = $newOwnerID; ";
			$sql2 = "UPDATE admin SET adminRole = 'admin' WHERE adminID = $newAdminID; ";


			if ($verbose) echo "<BR>". $sql1 . "<BR>". $sql2;
			$result1 = $conn->query($sql1);	
			// echo json_encode($result1);

			$result2 = $conn->query($sql2);	
			echo json_encode($result2);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($row0a['adminMatrixID'], $adminWTNum, 'swapAdmin4Owner', 'newOwner:' . $newOwnerID  . " - " . $row0a['adminName'] . "`newAdmin:" . $newAdminID . " - " . $row0b['adminName'] ,  true);

		}

		function getUpdatedDates($ID){
			$conn = connectToDatabase();

			$sql = "SELECT matrixID, matrixLastUpdated, matrixPrevUpdated FROM matrix  WHERE matrixID = " . $ID . " ;";
			$row = $conn->query($sql)->fetch_assoc();

			echo json_encode($row);
			// PART OF INSERT NEW MATRIX routine ... so no need to Log Activity
			// $adminWTNum = $_GET['adminWTNum'];
			// logActivity($ID, $adminWTNum, 'newLink', 'type:' . $type . "`link:" . $value ,  true);

		}


		function insertNewLinkInMatrix($ID, $type, $value){
			$conn = connectToDatabase();

			$sql = "UPDATE matrix SET matrix" . $type . " = '" .  $value  . "' WHERE matrixID = " . $ID . " ;";
			$result = $conn->query($sql);

			// PART OF INSERT NEW MATRIX routine ... so no need to Log Activity
			// $adminWTNum = $_GET['adminWTNum'];
			// logActivity($ID, $adminWTNum, 'newLink', 'type:' . $type . "`link:" . $value ,  true);

		}



	// ADMIN FUNCTIONS - for adding, updating, removing access rights for owners, admin, contributors or viewers
	// =================
		function addAdmin($ID, $WTID) {
			global $verbose;
			if ($verbose) echo "<BR>" . "addAdmin" . "<BR>";

			$WTNum = $_GET['WTNum'];
			$name = $_GET['name'];
			$role = $_GET['role'];
			$settings = $_GET['settings'];

			$return = addNewAdmin($ID, $WTID, $WTNum, $name, $role, $settings);

			echo json_encode($return);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'addAdmin', 'name:' . $name  . "`role:" . $role . "`IDs:" . $WTNum . " - " . $WTID . "`settings:" . $settings ,  true);

		}

		function addNewAdmin($ID, $WTID, $WTNum, $name, $role, $settings){
			global $verbose;
			if ($verbose) echo "<BR>" . "addNewAdmin" . "<BR>";

			$conn = connectToDatabase();

			
			$WTID = str_replace("'","\\'", $WTID );
			$name = str_replace("'","\\'", $name );
			
			
			 	// adminMatrixID	int			No	None				
				// adminWTNum	int			No	None				
				// adminWTID	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminLastLogin	datetime			No	None				
				// adminRole
				// adminSettings	varchar(500)	utf8mb4_0900_ai_ci		No	None				
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql = "INSERT INTO admin (adminMatrixID,adminWTNum,adminWTID,adminName,adminLastLogin,adminRole,adminSettings) " .
				"VALUES ( " . $ID . " , " .  $WTNum  . ", '" . $WTID . "' , '". $name . "' , '". $timeUpdate . "' , '". $role . "' , '". $settings . "') ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";


			$conn->query($sql);

			$sql2 = "SELECT * FROM admin WHERE adminMatrixID = $ID AND adminWTNum = $WTNum ;";

			if ($verbose) echo "<BR>" . $sql2 . "<BR>";

			$row2 = $conn->query($sql2)->fetch_assoc();

			return $row2;
		}

		function updateAdmin($ID, $WTNum){
			global $verbose;
			if ($verbose) echo "<BR>" . "updateAdmin" . "<BR>";
			$role = $_GET['role'];
			$settings = $_GET['settings'];


			$conn = connectToDatabase();
			 	// adminMatrixID	int			No	None				
				// adminWTNum	int			No	None				
				// adminWTID	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminLastLogin	datetime			No	None				
				// adminRole
				// adminSettings	varchar(500)	utf8mb4_0900_ai_ci		No	None				
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql = "UPDATE admin SET adminRole = '". $role . "' , adminSettings = '". $settings . "' WHERE adminMatrixID = " . $ID . " AND adminWTNum = " . $WTNum . ";";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";


			$conn->query($sql);

			$sql2 = "SELECT * FROM admin WHERE adminMatrixID = $ID AND adminWTNum = $WTNum ;";

			if ($verbose) echo "<BR>" . $sql2 . "<BR>";

			$row2 = $conn->query($sql2)->fetch_assoc();

			echo json_encode($row2);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'updateAdmin', 'name:' . $row2['adminName']  . "`role:" . $row2['adminRole'] . "`settings:" . $row2['adminSettings'] ,  true);

		}

		function removeAdmin($ID, $WTNum){
			global $verbose;
			if ($verbose) echo "<BR>" . "removeAdmin" . "<BR>";
			$role = $_GET['role'];
			$settings = $_GET['settings'];


			$conn = connectToDatabase();
			 	// adminMatrixID	int			No	None				
				// adminWTNum	int			No	None				
				// adminWTID	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// adminLastLogin	datetime			No	None				
				// adminRole
				// adminSettings	varchar(500)	utf8mb4_0900_ai_ci		No	None				
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql0 = "SELECT * FROM admin WHERE adminMatrixID = $ID AND adminWTNum = $WTNum ;";
			if ($verbose) echo "<BR>" . $sql0 . "<BR>";
			$row0 = $conn->query($sql0)->fetch_assoc();



			$sql = "UPDATE admin SET adminMatrixID = " . (-1 * $ID) . " WHERE adminMatrixID = " . $ID . " AND adminWTNum = " . $WTNum . ";";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";


			$result = $conn->query($sql);
			
			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'removeAdmin', 'name:' . $row0['adminName']  . "`IDs:" . $row0['adminWTNum'] . " - " . $row0['adminWTID']  ,  true);

		}


	// DNA TESTER FUNCTIONS - for adding, updating, removing DNA Testers
	// =================
		function addNewTester($ID, $WTID, $WTNum, $name){
			global $verbose;
			if ($verbose) echo "<BR>" . "addNewTester" . "<BR>";

			$conn = connectToDatabase();
				// 1 	testerID Primary	bigint			No	None		AUTO_INCREMENT		

				// 2	testerWTID	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 3	testerWTNum	int			No	None				
				// 4	testerName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 6	testerMatrixID	int			No	None				
				// 5	testerType	char(1)	utf8mb4_0900_ai_ci		No	None				
				// 7	testerBio	varchar(1000)	utf8mb4_0900_ai_ci		No	None				
				// 8	testerLNAB	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 9	testerGender	varchar(1)	utf8mb4_0900_ai_ci		No	None				
				// 10	testerLiving	tinyint(1)			No	None				
				// 11	testerGEDmatch	varchar(50)	utf8mb4_0900_ai_ci		No	None				
				// 12	testerMitoYmtKit	varchar(20)	utf8mb4_0900_ai_ci		No	None				
				// 13	testerMitoYyKit	varchar(20)	utf8mb4_0900_ai_ci		No	None				
				// 14	testerHaploY	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 15	testerHaploMT

			

			$type = $_GET['type'];
			// $bio = $_GET['bio'];
			// $LNAB = $_GET['LNAB'];
			$gender = $_GET['gender'];
			$living = $_GET['living'];
			$GEDmatch = $_GET['GEDmatch'];
			$mtKit = $_GET['mtKit'];
			$yKit = $_GET['yKit'];
			$haploY = $_GET['haploY'];
			$haploMT = $_GET['haploMT'];
			$testerTests = $_GET['testerTests'];

			$bio = str_replace("'","\\'", ($_GET['bio']));
			$LNAB = str_replace("'","\\'", ($_GET['LNAB']));
			$WTID = str_replace("'","\\'", $WTID );
			$name = str_replace("'","\\'", $name );
			
			

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			if ($type == "O") {		
				$sqlOther = "INSERT INTO others (otherFullName,otherSurname,otherMatrixID,otherBio,otherGender,otherIsLiving) " .
					"VALUES ( '" . $name . "' , '" .  $LNAB  . "' , ". $ID . " , '". $bio . "' , '". $gender . "' , ". $living  . ") ;";

				if ($verbose) echo "<BR>" . $sql . "<BR>";

				$resultOther = $conn->query($sqlOther);

				if ($resultOther) {
					$sql2 = "SELECT otherID FROM others WHERE otherMatrixID = " . $ID . " ORDER BY otherID DESC;";

					if ($verbose) echo "<BR>" . $sql2 . "<BR>";

					$row2 = $conn->query($sql2)->fetch_assoc();
					if ($row2['otherID'] && $row2['otherID'] > 0) {
						$WTNum = $row2['otherID'];
					}
				}
			}



			// echo json_encode($row2);

			$sql = "INSERT INTO testers (testerWTID,testerWTNum,testerName,testerMatrixID,testerType,testerBio,testerLNAB,testerGender,testerLiving,testerGEDmatch,testerMitoYmtKit,testerMitoYyKit,testerHaploY,testerHaploMT,testerTests) " .
				"VALUES ( '" . $WTID . "' , " .  $WTNum  . ", '" . $name . "' , ". $ID . " , '". $type . "' , '". $bio . "' , '". $LNAB . "' , '". $gender . "' , ". $living . " , '" . $GEDmatch . "' , '" . $mtKit . "' , '" . $yKit . "' , '"  . $haploY  . "' , '" . $haploMT . "' , '" . $testerTests  . "') ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);

			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'addTester', 'name:' . $name  . "`IDs:" . $WTNum . " - " . $WTID . "`tests:" . $testerTests ,  true);
		}

		function updateTester($mID, $tID){
			global $verbose;
			if ($verbose) echo "<BR>" . "updateTester" . "<BR>";

			$conn = connectToDatabase();
				// 1 	testerID Primary	bigint			No	None		AUTO_INCREMENT		
				// 2	testerWTID	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 3	testerWTNum	int			No	None				
				// 4	testerName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 6	testerMatrixID	int			No	None				
				// 5	testerType	char(1)	utf8mb4_0900_ai_ci		No	None				
				// 7	testerBio	varchar(1000)	utf8mb4_0900_ai_ci		No	None				
				// 8	testerLNAB	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 9	testerGender	varchar(1)	utf8mb4_0900_ai_ci		No	None				
				// 10	testerLiving	tinyint(1)			No	None				
				// 11	testerGEDmatch	varchar(50)	utf8mb4_0900_ai_ci		No	None				
				// 12	testerMitoYmtKit	varchar(20)	utf8mb4_0900_ai_ci		No	None				
				// 13	testerMitoYyKit	varchar(20)	utf8mb4_0900_ai_ci		No	None				
				// 14	testerHaploY	varchar(100)	utf8mb4_0900_ai_ci		No	None				
				// 15	testerHaploMT

			// $name = $_GET['name'];
			// $LNAB = $_GET['LNAB'];
			// $bio = $_GET['bio'];


			$LNAB = str_replace("'","\\'", ($_GET['LNAB']));
			$bio = str_replace("'","\\'", ($_GET['bio']));
			$name = str_replace("'","\\'", ($_GET['name']));
			$living = $_GET['living'];
			
			$GEDmatch = $_GET['GEDmatch'];
			$mtKit = $_GET['mtKit'];
			$yKit = $_GET['yKit'];
			$haploY = $_GET['haploY'];
			$haploMT = $_GET['haploMT'];
			$testerTests = $_GET['testerTests'];

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			
			// echo json_encode($row2);

			$sql = "UPDATE testers SET testerName = '" . $name . "',testerLNAB = '" . $LNAB . "', testerBio = '" . $bio . "' , testerLiving = $living, testerGEDmatch = '" . $GEDmatch . "', testerMitoYmtKit = '" . $mtKit . "' , testerMitoYyKit = '" . $yKit . "' , testerHaploY = '" . $haploY . "' , testerHaploMT = '" . $haploMT . "' , testerTests  = '" . $testerTests . "'" .
				" WHERE testerMatrixID = $mID AND testerID = $tID  ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);

			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($mID, $adminWTNum, 'updateTester', 'name:' . $name  . "`tests:" . $testerTests ,  true);
		}

		function removeTester($ID){
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql0 = "SELECT * FROM testers WHERE testerID = $ID ;";
			if ($verbose) echo "<BR>" . $sql0 . "<BR>";
			$row0 = $conn->query($sql0)->fetch_assoc();

			$sql = "UPDATE testers SET testerMatrixID = -1 * testerMatrixID WHERE testerID = " .  $ID .  " ;";
			if ($verbose) echo $sql;
			$result = $conn->query($sql);	

			$sql2 = "UPDATE DNAmatches SET dmMatrixID = -1 * dmMatrixID WHERE dmTester1ID = " .  $ID .  " OR  dmTester2ID = " .  $ID .  " ;";
			if ($verbose) echo $sql2;
			$result2 = $conn->query($sql2);	

			$sql3 = "UPDATE testerMatches SET tmMatrixID = -1 * tmMatrixID, tmAhnenNum = -1 * tmAhnenNum WHERE tmTester1ID = " .  $ID  .  " ;";
			if ($verbose) echo $sql3;
			$result3 = $conn->query($sql3);	

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($row0['testerMatrixID'], $adminWTNum, 'removeTester', 'name:' . $row0['testerName']  . "`IDs:" . $row0['testerWTNum'] . " - " . $row0['testerWTID']  ,  true);
		}

	// SHARED ANCESTOR FUNCTIONS - for adding, updating, removing Shared Ancestors
	// =================
		function addNewSharedAncestor($ID, $WTID, $WTNum, $name){
			global $verbose;
			if ($verbose) echo "<BR>" . "addNewTester" . "<BR>";

			$conn = connectToDatabase();
			

			$type = $_GET['type'];
			$bio = str_replace("'","\\'", ($_GET['bio']));
			$LNAB = str_replace("'","\\'", ($_GET['LNAB']));
			$WTID = str_replace("'","\\'", $WTID );
			$name = str_replace("'","\\'", $name );
			
			
			$gender = $_GET['gender'];
			$living = $_GET['living'];

			
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');


			if ($type == "O") {		
				$sqlOther = "INSERT INTO others (otherFullName,otherSurname,otherMatrixID,otherBio,otherGender,otherIsLiving) " .
					"VALUES ( '" . $name . "' , '" .  $LNAB  . "' , ". $ID . " , '". $bio . "' , '". $gender . "' , ". $living  . ") ;";

				if ($verbose) echo "<BR>" . $sql . "<BR>";

				$resultOther = $conn->query($sqlOther);

				if ($resultOther) {
					$sql2 = "SELECT otherID FROM others WHERE otherMatrixID = " . $ID . " ORDER BY otherID DESC;";

					if ($verbose) echo "<BR>" . $sql2 . "<BR>";

					$row2 = $conn->query($sql2)->fetch_assoc();
					if ($row2['otherID'] && $row2['otherID'] > 0) {
						$WTNum = $row2['otherID'];
					}
				}
			}


			$sql = "INSERT INTO ancestors (ancestorWTID,ancestorWTNum,ancestorName,ancestorMatrixID,ancestorType,ancestorBio,ancestorLNAB,ancestorGender,ancestorIsLiving) " .
				"VALUES ( '" . $WTID . "' , " .  $WTNum  . ", '" . $name . "' , ". $ID . " , '". $type . "' , '". $bio . "' , '". $LNAB . "' , '". $gender . "' , ". $living  . ") ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);

			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'addAncestor', 'name:' . $name  . "`IDs:" . $WTNum . " - " . $WTID  ,  true);
		}

		function updateAncestor($ID, $name){
			//"updateAncestor", ["ID=" + currentMatrix.matrixID, "AncID=" + ancRec.ancestorID , "name=" + newName, "LNAB=" + newLNAB , "gender=" + newGender, "living=" + newIsLiving, "bio=" + theBio
			global $verbose;
			if ($verbose) echo "<BR>" . "updateAncestor" . "<BR>";

			$conn = connectToDatabase();
			

			$AncID = $_GET['AncID'];
			
			$gender = $_GET['gender'];
			$living = $_GET['living'];

			$LNAB = str_replace("'","\\'", ($_GET['LNAB']));
			$bio = str_replace("'","\\'", ($_GET['bio']));
			$name = str_replace("'","\\'", $name );

			 

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			
			// echo json_encode($row2);

			$sql = "UPDATE ancestors SET ancestorIsLiving = $living, ancestorName = '" . $name . "', ancestorLNAB = '" . $LNAB . "', ancestorGender = '" . $gender . "', ancestorBio = '" . $bio . "' WHERE ancestorMatrixID = $ID AND ancestorID = $AncID  ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result = $conn->query($sql);

			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($ID, $adminWTNum, 'updateAncestor', 'name:' . $name  ,  true);
		}
			
		function removeSharedAncestor($ID){
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql0 = "SELECT * FROM ancestors WHERE ancestorID = $ID ;";
			if ($verbose) echo "<BR>" . $sql0 . "<BR>";
			$row0 = $conn->query($sql0)->fetch_assoc();

			$sql = "UPDATE ancestors SET ancestorMatrixID = -1 * ancestorMatrixID WHERE ancestorID = " .  $ID .  " ;";
			if ($verbose) echo $sql;
			$result = $conn->query($sql);	

			$sql3 = "UPDATE ancestorMatches SET amMatrixID = -1 * amMatrixID, amAhnenNum = -1 * amAhnenNum WHERE amAncestorID = " .  $ID  .  " ;";
			if ($verbose) echo $sql3;
			$result3 = $conn->query($sql3);	

			$adminWTNum = $_GET['adminWTNum'];
			logActivity($row0['ancestorMatrixID'], $adminWTNum, 'removeAncestor', 'name:' . $row0['ancestorName']  . "`IDs:" . $row0['ancestorWTNum'] . " - " . $row0['ancestorWTID']  ,  true);

		}

	// DNA MATCHES FUNCTIONS - for adding, updating, removing DNA Matches
	// =================
		function updateDNAmatch($ID){
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');
			
		    $Tester1ID = $_GET['Tester1ID'];
		    $Tester2ID = $_GET['Tester2ID'];
		    $TestID = $_GET['TestID'];
		    $Type = $_GET['Type'];
		    $TestTag = $_GET['TestTag'];
		    $MatrixID = $_GET['MatrixID'];
		    $CellID = $_GET['CellID'];
		    $AppTestID = $_GET['AppTestID'];
		    $Amount = $_GET['Amount'];
		    $Info = $_GET['Info'];
		    $Notes = $_GET['Notes'];
		    $DNAmatchAction = "addDNAmatch";

		  	
		  	$sqlTesters = "SELECT * FROM `testers` WHERE testerID = $Tester1ID OR testerID = $Tester2ID; ";
		  	
			$resultTesters = $conn->query($sqlTesters);	
			if ($resultTesters) {
				$testerOne = $resultTesters->fetch_assoc();
				$testerTwo = $resultTesters->fetch_assoc();
			}
				
			$sqlTest = "SELECT * FROM DNAtests WHERE dnaTestID = $TestID;";
			$resultTest = 	$conn->query($sqlTest);
			if ($resultTest) {
				$rowTest = $resultTest->fetch_assoc();	
			} else {
				$rowTest = [];
				$rowTest['dnaTestAbbrev'] = "unknown";
			}


		  	$sqlFind = "SELECT * FROM DNAmatches WHERE dmMatrixID = " . $ID . " AND dmCellID LIKE '" . $CellID . "' AND dmTestTag LIKE '" . $TestTag . "' ; ";
		  	if ($verbose) echo $sqlFind;
			$resultFind = $conn->query($sqlFind);	

			$doUpdate = false;

			if ($resultFind) {
				$rowFind = $resultFind->fetch_assoc();
				if ($rowFind['dmID'] > 0) {
					$doUpdate = true;		
				}
			}

			if ($verbose) echo "<BR> doUpdate : " . $doUpdate;

			if ($doUpdate == true) {
				$sqlAction = "UPDATE DNAmatches SET dmTester1ID = " . $Tester1ID . " ,  dmTester2ID = " . $Tester2ID . " ,  dmTestID = " . $TestID . " ,  dmType = '" . $Type . "' ,  dmTestTag = '" . $TestTag . "' ,  dmMatrixID = " . $MatrixID . " ,  dmCellID = '" . $CellID . "' ,  dmAppTestID = " . $AppTestID . " ,  dmAmount = '" . $Amount . "' ,  dmInfo = '" . $Info . "' , dmNotes = '" . $Notes . "' WHERE dmID = " . $rowFind['dmID'];
					$DNAmatchAction = "updateDNAmatch";
			} else  {
				$sqlAction = "INSERT INTO DNAmatches (  dmTester1ID, dmTester2ID, dmTestID, dmType, dmTestTag, dmMatrixID, dmCellID, dmAppTestID, dmAmount, dmInfo, dmNotes) 		VALUES ( " . $Tester1ID . " , " . $Tester2ID . " , " . $TestID . " , '" . $Type . "' , '" . $TestTag . "' , " . $MatrixID . " , '" . $CellID . "' , " . $AppTestID . " , '" . $Amount . "' , '" . $Info . "' , '" . $Notes . "') ;" ;
			}
			
			if ($verbose) echo "<BR> action : " . $sqlAction . "<BR>";

			
			$result = $conn->query($sqlAction);	

			echo json_encode($result);

			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'tester 1:' . $testerOne['testerWTID'] . " - " .  $testerOne['testerName'] . "`tester 2:" . $testerTwo['testerWTID'] . " - " .  $testerTwo['testerName'] ;
			$match = "match:" .  $Amount . ", " . $Info . " - " . $Notes  . "`test:" . $TestTag . " - " . $Type. " - " . $rowTest['dnaTestAbbrev'];
			logActivity($MatrixID, $adminWTNum, $DNAmatchAction, $peeps . "`" . $match ,  true);
		}
			
		function removeDNAmatch($ID){
			// "removeDNAmatch", ["ID1=" + testerNums[0] , "ID2=" + testerNums[1] , "dmType=" + testParts[1], "dmTestID=" + testParts[2] ]);
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$dmTester1ID = $_GET['ID1'];
			$dmTester2ID = $_GET['ID2'];
			$dmTestTag = $_GET['dmTestTag'];
			$dmTestType = $_GET['dmTestType'];

			$rowTest = [];
			$rowTest['dnaTestAbbrev'] = "unknown";

			$sqlTestTag = "SELECT dmTestID, dmTestTag FROM DNAmatches WHERE dmTestTag LIKE '$dmTestTag';";
			$resultTestTag = 	$conn->query($sqlTestTag);
			if ($resultTestTag) {
				$rowTestTag = $resultTestTag->fetch_assoc();	
				$TestID = $rowTestTag['dmTestID'];		

				$sqlTest = "SELECT * FROM DNAtests WHERE dnaTestID = $TestID;";
				$resultTest = 	$conn->query($sqlTest);
				if ($resultTest) {
					$rowTest = $resultTest->fetch_assoc();			
				}
			}


			$sqlTesters = "SELECT * FROM `testers` WHERE testerID = $dmTester1ID OR testerID = $dmTester2ID; ";


		  	
			$resultTesters = $conn->query($sqlTesters);	
			if ($resultTesters) {
				$testerOne = $resultTesters->fetch_assoc();
				$testerTwo = $resultTesters->fetch_assoc();
			}
				

			$sqlCount = "SELECT * FROM DNAmatches WHERE dmTester1ID = $dmTester1ID AND  dmTester2ID = $dmTester2ID AND  dmType LIKE '$dmTestType' AND  dmTestTag LIKE '$dmTestTag' AND dmMatrixID = $ID; ";
			$resultCount = $conn->query($sqlCount);	

			$sql1 = "DELETE FROM DNAmatches WHERE dmTester1ID = $dmTester1ID AND  dmTester2ID = $dmTester2ID AND  dmType LIKE '$dmTestType' AND  dmTestTag LIKE '$dmTestTag' AND dmMatrixID = $ID; ";

			if ($verbose) echo "<BR>" . $sql1 . "<BR>";
			$result1 = $conn->query($sql1);	
			echo json_encode($result1);		


			if ($result1 && $resultCount->num_rows > 0){
				$adminWTNum = $_GET['adminWTNum'];
				$peeps = 'tester 1:' . $testerOne['testerWTID'] . " - " .  $testerOne['testerName'] . "`tester 2:" . $testerTwo['testerWTID'] . " - " .  $testerTwo['testerName'] ;
				$match = "test:" . $dmTestTag . " - " . $dmTestType. " - " . $rowTest['dnaTestAbbrev'] ; ///. "`count:" . $resultCount->num_rows;
				logActivity($testerOne['testerMatrixID'], $adminWTNum, 'removeDNAmatch', $peeps . "`" . $match ,  true);	
			}
		}
			


	// DNA TESTER MATCH FUNCTIONS - for adding, updating, removing DNA Testers Matches to Gateway Ancestors
	// =================
		function addTesterMatch($mID, $tID){
			global $verbose;
			if ($verbose) echo "<BR>" . "addNewTester" . "<BR>";

			$conn = connectToDatabase();
			// 1	tmID Primary	int			No	None		AUTO_INCREMENT	
			// 2	tmMatrixID	int			No	None			
			// 4	tmTesterID	int			No	None			
			// 3	tmAncestorWTNum	int			No	None			
			// 5	tmAncestorWTID	varchar(50)	utf8mb4_0900_ai_ci		No	None			
			// 6	tmAhnenNum	int			No	None			
			// 7	tmNotes	varchar(500)	utf8mb4_0900_ai_ci		No	None	

			

			$ancWTNum = $_GET['WTNum'];
			$ancWTID =  str_replace("'","\\'", ($_GET['WTID']));
			$ahnNum = $_GET['ahnNum'];

			// $notes = $_GET['notes'];	
			$notes = str_replace("'","\\'", $notes );

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$sql0 = "UPDATE testerMatches SET tmMatrixID = -1 * tmMatrixID , tmTesterID = -1 * tmTesterID , tmAhnenNum = -1 * tmAhnenNum WHERE tmMatrixID = $mID AND tmTesterID = $tID  AND tmAhnenNum = $ahnNum ;";


			$sql = "INSERT INTO testerMatches (tmMatrixID,tmTesterID,tmAncestorWTNum,tmAncestorWTID,tmAhnenNum,tmNotes) " .
				"VALUES ( " . $mID . " , " .  $tID . ", " . $ancWTNum . ", '" . $ancWTID . "' , ". $ahnNum . " , '". $notes  . "') ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$result0 = $conn->query($sql0);
			$result = $conn->query($sql);

			echo json_encode($result);

			$sqlTesters = "SELECT * FROM `testers` WHERE testerID = $tID; ";		  	
			$resultTesters = $conn->query($sqlTesters);	
			if ($resultTesters) {
				$testerOne = $resultTesters->fetch_assoc();
			}
						
			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'tester:' . $testerOne['testerWTID'] . " - " .  $testerOne['testerName']  ;
			$match = "gatewayAnc:" .  $ancWTID . " - " . $ancWTNum . " @ " . $ahnNum ;
			logActivity($mID, $adminWTNum, 'addTesterMatch', $peeps . "`" . $match ,  true);
			

		}

		function updateTesterMatch($mID, $tID){
			global $verbose;
			if ($verbose) echo "<BR>" . "updateTester" . "<BR>";

			$conn = connectToDatabase();
			// 1	tmID Primary	int			No	None		AUTO_INCREMENT	
			// 2	tmMatrixID	int			No	None				
			// 4	tmTesterID	int			No	None				
			// 3	tmAncestorWTNum	int			No	None			
			// 5	tmAncestorWTID	varchar(50)	utf8mb4_0900_ai_ci		No	None			
			// 6	tmAhnenNum	int			No	None				
			// 7	tmNotes	varchar(500)	utf8mb4_0900_ai_ci		No	None	

			$ancWTNum = $_GET['WTNum'];
			$ancWTID =  str_replace("'","\\'", ($_GET['WTID']));
			$ahnNum = $_GET['ahnNum'];

			$notes = $_GET['notes'];	 

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			// $bio = str_replace("'","\\'", ($_GET['bio']));
			// $name = str_replace("'","\\'", $name );

			
			// echo json_encode($row2);

			$sql0 = "SELECT * FROM testerMatches WHERE tmMatrixID = $mID AND tmTesterID = $tID AND tmAhnenNum = $ahnNum ;";
			$sql = "UPDATE testerMatches SET tmAncestorWTNum = $ancWTNum, tmAncestorWTID = '" . $ancWTID . "', tmAhnenNum = " . $ahnNum . " WHERE tmMatrixID = $mID AND tmTesterID = $tID AND tmAhnenNum = $ahnNum ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			$resultAncestor = $conn->query($sql0);
			if ($resultAncestor) {
				$rowOldAncestor = $resultAncestor->fetch_assoc();
				$prevAncestorGateway = $rowOldAncestor['tmAncestorWTID'];
			} else {
				$prevAncestorGateway = "unknown";
			}
			$result = $conn->query($sql);

			echo json_encode($result);

			$sqlTesters = "SELECT * FROM `testers` WHERE testerID = $tID; ";		  	
			$resultTesters = $conn->query($sqlTesters);	
			if ($resultTesters) {
				$testerOne = $resultTesters->fetch_assoc();
			}
			
			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'tester:' . $testerOne['testerWTID'] . " - " .  $testerOne['testerName']  ;
			$match = "gatewayAnc:" .  $ancWTID . " - " . $ancWTNum . " @ " . $ahnNum . "`swappedOut:" . $prevAncestorGateway ;
			logActivity($mID, $adminWTNum, 'updateTesterMatch', $peeps . "`" . $match ,  true);
		}

		function removeTesterMatch($mID, $tID){
			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$ahnNum = $_GET['ahnNum'];

			$sql = "UPDATE testerMatches SET tmMatrixID = -1 * tmMatrixID , tmTesterID = -1 * tmTesterID , tmAhnenNum = -1 * tmAhnenNum WHERE tmMatrixID = $mID AND tmTesterID = $tID  AND tmAhnenNum = $ahnNum ;";
			if ($verbose) echo $sql;
			$result = $conn->query($sql);	
			echo json_encode($result);

			$sqlTesters = "SELECT * FROM `testers` WHERE testerID = $tID; ";		  	
			$resultTesters = $conn->query($sqlTesters);	
			if ($resultTesters) {
				$testerOne = $resultTesters->fetch_assoc();
			}
			
			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'tester:' . $testerOne['testerWTID'] . " - " .  $testerOne['testerName']  ;
			$match = "gatewayAnc @ " . $ahnNum ;
			logActivity($mID, $adminWTNum, 'removeTesterMatch', $peeps . "`" . $match ,  true);

		}


	// SHARED ANCESTOR MATCH FUNCTIONS - for adding, updating, removing Shared Ancestors Matches to Gateway Descendants
	// =================
		function addAncestorMatch($mID, $aID){
			global $verbose;
			if ($verbose) echo "<BR>" . "addNewTester" . "<BR>";

			$conn = connectToDatabase();
			 

			$descWTNum = $_GET['WTNum'];
			$descWTID =  str_replace("'","\\'", ($_GET['WTID']));
			$ahnNum = $_GET['ahnNum'];

			// $notes = $_GET['notes'];	
			$notes = str_replace("'","\\'", $notes );

			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');
			

			$sql = "INSERT INTO ancestorMatches (amMatrixID,amAncestorID,amDescendantWTNum,amDescendantWTID,amAhnenNum,amNotes) " .
				"VALUES ( " . $mID . " , " .  $aID . ", " . $descWTNum . ", '" . $descWTID . "' , ". $ahnNum . " , '". $notes  . "') ;";

			if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
			if ($verbose) echo "<BR>" . $sql . "<BR>";

			
			$result = $conn->query($sql);

			echo json_encode($result);

			$sqlAncs = "SELECT * FROM `ancestors` WHERE ancestorID = $aID; ";		  	
			$resultAncs = $conn->query($sqlAncs);	
			if ($resultAncs) {
				$thisAnc = $resultAncs->fetch_assoc();
			}
			
			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'ancestor:' . $thisAnc['ancestorWTID'] . " - " .  $thisAnc['ancestorName']  ;
			$match = "gatewayDesc:" .  $descWTID . " - " . $descWTNum . " @ " . $ahnNum ;
			logActivity($mID, $adminWTNum, 'addAncestorMatch', $peeps . "`" . $match ,  true);
			
		}

		function updateAncestorMatch($mID, $aID){
		}

		function removeAncestorMatch($mID, $aID){

			//    await retrieveFromSQL("removeAncestorMatch", ["mID=" + currentMatrix.matrixID, "aID=" + ancNum,  "WTNum=" + descWTNum,  "ahnNum=" + ahnNum]);

			global $verbose;
			$conn = connectToDatabase();
			$date = new DateTimeImmutable();
			$timeUpdate = $date->format('Y-m-d H:i:s');

			$descWTNum = $_GET['WTNum'];
			$ahnNum = $_GET['ahnNum'];

			$sql = "UPDATE ancestorMatches SET amMatrixID = -1 * amMatrixID , amAncestorID = -1 * amAncestorID , amAhnenNum = -1 * amAhnenNum WHERE amMatrixID = $mID AND amAncestorID = $aID  AND amDescendantWTNum = $descWTNum ;";
			if ($verbose) echo $sql;
			$result = $conn->query($sql);	
			echo json_encode($result);

			$sqlAncs = "SELECT * FROM `ancestors` WHERE ancestorID = $aID; ";		  	
			$resultAncs = $conn->query($sqlAncs);	
			if ($resultAncs) {
				$thisAnc = $resultAncs->fetch_assoc();
			}
			

			

			$adminWTNum = $_GET['adminWTNum'];
			$peeps = 'ancestor:' . $thisAnc['ancestorWTID'] . " - " .  $thisAnc['ancestorName']  ;
			$match = "gatewayDesc @ " . $ahnNum ;
			logActivity($mID, $adminWTNum, 'removeAncestorMatch', $peeps . "`" . $match ,  true);
			
		}





		// FUNCTIONS NO LONGER NEEDED

		// function addNewOtherPerson($ID, $name){
		// 	global $verbose;
		// 	if ($verbose) echo "<BR>" . "addNewOtherPerson" . "<BR>";

		// 	$conn = connectToDatabase();
		// 		// 1 	otherID Primary	bigint			No	None		AUTO_INCREMENT		

		// 		// 2	otherFullName	varchar(100)	utf8mb4_0900_ai_ci		No	None				
		// 		// 3	otherSurname	int			No	None				
		// 		// 6	otherMatrixID	int			No	None				
		// 		// 7	testerBio	varchar(1000)	utf8mb4_0900_ai_ci		No	None					

		// 	// $bio = $_GET['bio'];
		// 	$bio = str_replace("'","\\'", ($_GET['bio']));	
		// 	$name = str_replace("'","\\'", $name );
			

		// 	$surname = str_replace("'","\\'", ($_GET['LNAB']));
		// 	// $surname = $_GET['LNAB'];
		// 	$gender = $_GET['gender'];
		// 	$living = $_GET['living'];
			
		// 	$date = new DateTimeImmutable();
		// 	$timeUpdate = $date->format('Y-m-d H:i:s');

		// 	$sql = "INSERT INTO others (otherFullName,otherSurname,otherMatrixID,otherBio,otherGender,otherIsLiving) " .
		// 		"VALUES ( '" . $name . "' , '" .  $surname  . "' , ". $ID . " , '". $bio . "' , '". $gender . "' , ". $living  . ") ;";

		// 	if ($verbose) echo "<BR>" . $timeUpdate . "<BR>";
		// 	if ($verbose) echo "<BR>" . $sql . "<BR>";

		// 	$result = $conn->query($sql);

		// 	if ($result) {
		// 		$sql2 = "SELECT otherID FROM others WHERE otherMatrixID = " . $ID . " ORDER BY otherID DESC;";

		// 		if ($verbose) echo "<BR>" . $sql2 . "<BR>";

		// 		$row2 = $conn->query($sql2)->fetch_assoc();
		// 	}

		// 	echo json_encode($row2);
		// }


if ($verbose) {

?>

	<HTML>
		<HEAD>
		<TITLE>GG DNA Matrix DB</TITLE>
		
		<!-- For convenience, use JQuery for our Ajax interactions with the API. Use the cookie module to grab any existing user id. --> 
		<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
		<!-- <script src="//ajax.googleapis.com/ajax/libs/jquery/1.10.2/jquery.min.js"></script> -->
		<!-- <script type="text/javascript" src="http://code.jquery.com/jquery-1.7.1.js"></script>      -->
		

		<!-- Following code is based on example from https://www.tutorialspoint.com/how-to-create-javascript-alert-with-3-buttons-yes-no-and-cancel. -->
      <script>

			 
	</script>
</HEAD>
<BODY>

<?
	echo "<H1>G'day mate!</H1>";
	echo "GG DNA Matrix  - Database tester";

}

// **** ** *******  - ***** ** ****** ******** **** ** *** ** *** ****** ***
// MENU OF OPTIONS  - based on PSEUDO COMMANDS sent by the GG DNA Matrix app
// **** ** *******  - ***** ** ****** ******** **** ** *** ** *** ****** ***

// GENERIC OPTIONS - for Debugging
// ===============

if ($action == "BeginNow" && $ID > 0 ) {
	beginNow( $ID );
	exit;
} else if ($action == "listContents" && $tbl > "" ) {
	listAllContentsOfTable($tbl);



// PRIMARY FUNCTION - STARTS EVERYTHING - gets list of all GG DNA Matrixes that user has access to
// ================

} else if ($action == "matrixListFor" && $WTID > "" ) {
	getMatrixesOfAdmin($WTID);



// MATRIX FUNCTIONS - for creating, updating, retrieving GG DNA Matrix details and settings
// ================

} else if ($action == "insertNewMatrix" && $WTID > ""  && $name > "" ) {
	insertNewMatrix($WTID, $name);
} else if ($action == "updateExistingMatrix" && $ID > 0  && $name > "" ) {
	updateExistingMatrix($ID, $name);

} else if ($action == "getMatrixDetails" && $ID > "") {
	getMatrixDetails($ID);

} else if ($action == "swapAdmin4Owner" ) {
	swapAdmin4Owner();
} else if ($action == "getUpdatedDates" && $ID > ""  ) {
	getUpdatedDates($ID);
} else if ($action == "insertNewLinkInMatrix" && $ID > ""  && $type > ""   && $value > "" ) {
	insertNewLinkInMatrix($ID, $type, $value);



// ADMIN FUNCTIONS - for adding, updating, removing access rights for owners, admin, contributors or viewers
// ===============
} else if ($action == "addAdmin" && $ID > ""  && $WTID > ""   ) {
	addAdmin($ID, $WTID);
} else if ($action == "updateAdmin" && $ID > "" && $WTNum > "") {
	updateAdmin($ID, $WTNum);
} else if ($action == "removeAdmin" && $ID > "" && $WTNum > "") {
	removeAdmin($ID, $WTNum);



// DNA TESTER FUNCTIONS - for adding, updating, removing DNA Testers
// ====================
} else if ($action == "addNewTester" && $ID > ""  && $WTID > ""   && $name > "" ) {
	addNewTester($ID, $WTID, $WTNum, $name);
} else if ($action == "updateTester" && $mID > "" && $tID > "") {
	updateTester($mID, $tID);
} else if ($action == "removeTester" && $ID > "") {
	removeTester($ID);


// SHARED ANCESTOR FUNCTIONS - for adding, updating, removing Shared Ancestors
// =========================
} else if ($action == "addNewSharedAncestor" && $ID > ""  && $WTID > ""   && $name > "" ) {
	addNewSharedAncestor($ID, $WTID, $WTNum, $name);
} else if ($action == "updateAncestor" && $ID > ""  && $name > "" ) {
	//"updateAncestor", ["ID=" + currentMatrix.matrixID, "AncID=" + ancRec.ancestorID , "name=" + newName, "LNAB=" + newLNAB , "gender=" + newGender, "living=" + newIsLiving, "bio=" + theBio
	updateAncestor($ID, $name);
} else if ($action == "removeSharedAncestor" && $ID > "") {
	removeSharedAncestor($ID);


// DNA MATCHES FUNCTIONS - for adding, updating, removing DNA Matches
// =====================
} else if ($action == "updateDNAmatch" && $ID > "") {
	updateDNAmatch($ID);
} else if ($action == "removeDNAmatch" && $ID > "") {
	removeDNAmatch($ID);


// DNA TESTER MATCH FUNCTIONS - for adding, updating, removing DNA Testers Matches to Gateway Ancestors
// ==========================
} else if ($action == "addTesterMatch" && $mID > "" && $tID > "") {
	addTesterMatch($mID, $tID);
} else if ($action == "updateTesterMatch" && $mID > "" && $tID > "") {
	updateTesterMatch($mID, $tID);
} else if ($action == "removeTesterMatch" && $mID > "" && $tID > "") {
	removeTesterMatch($mID, $tID);


// SHARED ANCESTOR MATCH FUNCTIONS - for adding, updating, removing Shared Ancestors Matches to Gateway Descendants
// ===============================
} else if ($action == "addAncestorMatch" && $mID > "" && $aID > "") {
	addAncestorMatch($mID, $aID);
} else if ($action == "updateAncestorMatch" && $mID > "" && $aID > "") {
	updateAncestorMatch($mID, $aID);
} else if ($action == "removeAncestorMatch" && $mID > "" && $aID > "") {
	removeAncestorMatch($mID, $aID);



// UTILITY FUNCTIONS - to be used to perform special tasks - usually called as part of other functions, but made accessible for API, just in case it's needed here
// =================	

} else if ($action == "updateUpdateDate" && $ID > 0) {
	updateUpdateDate($ID);

} else if ($action == "logActivity" && $mID > 0) {
	
	$details = $_GET['details'];	
	$doUpdateDate = $_GET['doUpdateDate'];	

	logActivity($mID, $adminWTNum, $type, $details, $doUpdateDate);

} else if ($action == "viewLog" && $mID > 0) {
	
	
	viewLog($mID);

// UNUSED FUNCTIONS - not needed
// =================	

		// } else if ($action == "addNewOtherPerson" && $ID > ""  && $name > "" ) {
			// 	addNewOtherPerson($ID, $name);


		// } else if ($action == "AddMatrix" && $WTNum > 0 && $WTID > ""  && $name > "" ) {
			// 	// echo "<HR/>READY to ADD box # " . $box;
			// 	$shortName = $_GET['shortName'];	
			// 	$desc = $_GET['desc'];	
			// 	$settings = $_GET['settings'];	
			// 	$WTname = $_GET['WTname'];	

			// 	if (!$shortName || $shortName == "") {
			// 		$shortName = str_replace("DNA Matrix","",$name);
			// 	}
			// 	if ($verbose) echo "<P>","<BR>name:",$name,"<BR>shortName:", $shortName,"<BR>desc:",$desc,"<BR>settings:",$settings,"<BR>WTNum:",$WTNum,"<BR>WTID:", $WTID,"<BR>WTname:", $WTname;
			// 	addMatrix($name, $shortName,$desc,$settings,$WTNum, $WTID, $WTname);

			// 	exit;
	


// =====================================================	
// ELSE ... IN CASE an INVALID PSEUDO COMMAND IS CALLED:
// =====================================================	
} else {
	// echo "nothing to see here ...";
	echo json_encode(array("status" => "UnknownAction"));

	$shortName = $_GET['shortName'];	
	$desc = $_GET['desc'];	
	$settings = $_GET['settings'];	
	$WTname = $_GET['WTname'];	
	if ($verbose) echo "<P>","<BR>name:",$name,"<BR>shortName:", $shortName,"<BR>desc:",$desc,"<BR>settings:",$settings,"<BR>WTNum:",$WTNum,"<BR>WTID:", $WTID,"<BR>WTname:", $WTname;

}

if ($verbose) {


	echo "</BODY></HTML>";

}



