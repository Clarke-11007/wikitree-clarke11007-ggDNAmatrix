// =====================================================
// CODE TAKEN FROM WIKITREE PAGES as of MARCH 18th, 2022
// =====================================================

// DIV added to main appJStest.php shell for each app, in case it's needed
// =======================================================================

// <div id="dnaTestComparator">
// 	<div id="dtcCloser" onClick="dtcCloseComparator()">X</div>
// 	<div id="dtcSectionContainer"></div>
// 	<div id="dtcStatus"></div>
// 	<div id="dtcManualSection">
// 		<span id="dtcCloseManualButton" onClick="dtcManuallyAddTest(\\'close\\');">X</span>
// 		<input type="text" class="small" name="dtcManualAddTestId" id="dtcManualAddTestId" value="" size=10>
// 		<input type="hidden" name="dtcManualAddTestName" id="dtcManualAddTestName" value="">
// 		<div class="dtcManualPlaceholder" id="dtcManualPlaceholder" data-test-id="" data-test-name=""></div>
// 		<input type="button" class="button small" name="dtcManualAddButton" id="dtcManualAddButton" value="Add" onClick="dtcDoManuallyAddTest();">
// 	</div>
// 	<div id="dtcSectionButtonBox" class="small"></div>
// 	<span id="dtcHelpButton" class="small">[<a href="/wiki/Help:DNA_Comparison" target="_Help" title="Click here for help on DNA test comparisons">help</a>]</span>
// </div>



function dtcCloseComparator(){	
	$('#dnaTestComparator').hide(400);
}
	
function dtcAddTest(item){
	var html;
	var testName=item.data('testName');
	var testId=item.data('testId');
	var testItemId='dtcTestItem_'+testName+'_'+testId;
	dtcShowSection(testName);
	if($("#"+testItemId).length){
		$('#dnaTestComparator').show();
		dtcStatus(testId+" is included.");
		return;
	}
	if(!(testName in dtcLinks)){
		$('#dnaTestComparator').show();
		dtcStatus("Internal error - "+testName+" has no link.");
		return;
	}
	if(!$('#dtcTestSection_'+testName).length){
		html='<div class="dtcTestSection" id="dtcTestSection_'+testName+'">';
		var title='Compare Tests for '+testName;
		if(dtcLinks[testName]['title']){
			title=dtcLinks[testName]['title'];
		}
		html+='<div class="dtcTestTitle">'+title+'</div>';
		html+='<div class="dtcTestButton" id="dtcCompareButton_'+testName+'" style="display:none;" onClick="dtcCompare(\''+testName+'\')">Compare</div>';
		html+='<span class="small" style="float:right; width:50%;" id="dtcCompareButtonNote_'+testName+'">Select or enter another test ID to compare them.<br /></span>';
		html+='<ul class="dtcTestList" id="dtcTestList_'+testName+'"></ul>';
		html+='<div style="clear:both;"></div>';
		html+='<span class="small pseudolink" onClick="dtcManuallyAddTest(\''+testName+'\');">[enter another '+testName+']</span>';
		html+='<div style="clear:both;"></div>';
		html+='</div>';$('#dtcSectionContainer').append(html);
		html='<div style="small" class="dtcSectionButton">[<span class="small pseudolink" onClick="dtcShowSection(\''+testName+'\');">'+testName+'</span>]</div>';

		$('#dtcSectionButtonBox').append(html);
	};


	if(dtcLinks[testName]['maxCount']){
		var n=$('#dtcTestList_'+testName).children('li').length;
		if(n>=dtcLinks[testName]['maxCount']){
			$('#dnaTestComparator').show();
			dtcStatus("There are already "+n+" tests selected. Please remove one to add another.");
			return;
		}
	}

	html='<li id="'+testItemId+'" data-test-id="'+testId+'">'+testId;
	html+='<span class="dtcRemoveTestButton" data-test-id="'+testId+'" onClick="dtcRemoveTestItem(\''+testName+'\',\''+testId+'\')")>X</span>';
	html+='</li>';

	$('#dtcTestList_'+testName).append(html);

	showOrHideCompare(testName);
	$('#dnaTestComparator').show();
}

function dtcManuallyAddTest(testName){	
	if(testName=='close'){
		$('#dtcManualSection').hide();
	}else{
		var n=$('#dtcTestList_'+testName).children('li').length;
		if(dtcLinks[testName]['maxCount']>0&&n>=dtcLinks[testName]['maxCount']){
			dtcStatus("There are already "+n+" tests selected. Please remove one to add another.");
			return;
		}else{
			$('#dtcManualAddTestName').val(testName);
			$('#dtcManualAddTestId').val('');
			$('#dtcManualSection').show();
		}
	}
}

function dtcDoManuallyAddTest(){
	var testName=$('#dtcManualAddTestName').val();
	var testId=$('#dtcManualAddTestId').val();
	$('#dtcManualPlaceholder').data('testId',testId);
	$('#dtcManualPlaceholder').data('testName',testName);
	dtcAddTest($('#dtcManualPlaceholder'));
	$('#dtcManualSection').hide();
}

function dtcRemoveTestItem(testName,testId){
	var testItemId='dtcTestItem_'+testName+'_'+testId;
	$('#'+testItemId).remove();
	showOrHideCompare(testName);
}

function showOrHideCompare(testName){
	var n=$('#dtcTestList_'+testName).children('li').length;
	if((dtcLinks[testName]['minCount']==0||(n>=dtcLinks[testName]['minCount']))&&(dtcLinks[testName]['maxCount']==0||(n<=dtcLinks[testName]['maxCount']))){
		$('#dtcCompareButton_'+testName).show();
		$('#dtcCompareButtonNote_'+testName).hide();
	}else{
		$('#dtcCompareButton_'+testName).hide();
		$('#dtcCompareButtonNote_'+testName).show();
	}
}

function dtcCompare(testName){
	testIdList=[];
	$('#dtcTestList_'+testName+' > li').each(
		function(index){
			testIdList.push($(this).data('testId'));
		}
	);

	var url=dtcLinks[testName]['link'];
	if(testName=='gedmatch'){
		url=url.replace(/::kit1::/,testIdList[0]);
		url=url.replace(/::kit2::/,testIdList[1]);
	}else{
		var s=',';
		if(dtcLinks[testName]['listItemSeparator']){
			s=dtcLinks[testName]['listItemSeparator'];
		}
		url=url.replace(/::testIdList::/,testIdList.YOIN(s));
	}
	dtcStatus('Comparing '+testName+' tests');
	window.open(url);
}

function dtcStatus(msg){
	$('#dtcStatus').html(msg);
	$('#dtcStatus').fadeIn(100);
	$('#dtcStatus').fadeOut(6000);
}

function dtcShowSection(testName){
	for(otherTestName in dtcLinks){
		if($('#dtcTestSection_'+otherTestName).length){
			if(otherTestName!=testName){
				$('#dtcTestSection_'+otherTestName).hide();
			}else{
				$('#dtcTestSection_'+otherTestName).show();
			}
		}
	}
}