/**
 *
 * (c) Copyright VNexsus 2025
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 */
(function(window, undefined){

	var filepath = parent.AscDesktopEditor.LocalFileGetSourcePath();

	window.Asc.plugin.init = function() {
	};

	window.Asc.plugin.event_onDocumentContentReady = function()  {
		const req = new XMLHttpRequest();
		req.open("GET", filepath, true);
		req.responseType = "blob";
		req.onload = (event) => {
			const data = req.response;
			JSZip.loadAsync(data).then(function(zip) {
				zip.file('xl/workbook.xml').async('string').then(function(filedata){
						let parser = new DOMParser();
						let xmlDoc = parser.parseFromString(filedata, "application/xml");
						let calcPr = xmlDoc.getElementsByTagName("calcPr");
						if(calcPr.length > 0) {
							let fullPrecision = calcPr.item(0).getAttribute('fullPrecision') || 1;
							if(parseInt(fullPrecision) == 0){
								new parent.Common.UI.SynchronizeTip({
										extCls: "no-arrow",
										placement: "bottom",
										target: parent.$(".toolbar"),
										text: "<div style='margin-bottom: 5px'><b>«Точность как на экране»</b><br>В документе включена опция «Точность как на экране»! Расчитанные в Р7-Офис значения могут не совпадать с сохраненными.</div>",
										showLink: false,
										showButton: false
									}).on({
										closeclick: function() {
											this.close()
										}
									}).show()
							}
						}
				});
			});
		};
		req.send();
	};

})(window, undefined);
