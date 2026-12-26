// UI-only dictionary. Never translate document cells, evidence, filenames or extracted values.
export const zh = Object.fromEntries(`Connection Settings|连接设置
Office|办公室
Rename office|重命名办公室
Reception|文件接收
DGD Reader|DGD 文件读取
Scan Reader|扫描件读取
DGD Checker|DGD 检查
Document Review|文件复核
AWB Matching|运单匹配
NOTOC Checker|NOTOC 核对
Report Desk|报告整理
Courier|文件传递员
Receive documents|接收文件
Read PDF text|读取 PDF 文字
Read scanned pages|读取扫描件
Interpret DG fields|识别危险品资料
Review / recover|复核与恢复
Link source groups|匹配申报项目
Compare values|核对资料
Pack the report|整理报告
Check incoming files|检查收到的文件
Read the declaration|读取申报单
Look closely at the scan|查看扫描件
Organise DG fields|整理危险品资料
Check the evidence|复核原始凭证
Find corresponding rows|寻找对应行
Compare DGD and NOTOC|核对 DGD 和 NOTOC
Consolidate the report|汇总报告
Coffee break|喝咖啡
On a break|休息中
Dozing…|打瞌睡…
Pause motion|暂停动画
Resume motion|继续动画
THE LOCAL TEAM / WORKING TOGETHER|本地团队 / 协同工作
Watch the team pass documents, check evidence and pack your report.|观看团队传递文件、核对凭证并整理报告。
DOCUMENT TRANSFER AISLE|文件传递通道
SOURCE DOCUMENTS FIRST|以原始文件为准
ACTUAL PROCESSING|实际处理状态
LIVE COURIER|文件传递状态
Waiting for documents|等待文件
No files in progress|暂无处理中的文件
Waiting at intake|等待接收文件
Work starts after document delivery.|文件送达后开始处理。
Recent real processing events|最近处理记录
FINAL HANDOVER|最终交接
Preparing|准备中
Delivered|已送达
Gathering papers|收集文件
Packing folder|整理文件夹
Walking to results|前往报告台
RESULTS DESK|报告台
Results are available as soon as checking finishes, even while the robot is delivering them.|检查完成后即可查看结果，无需等待动画结束。
Processing ended · no queued handoffs.|处理结束，无待交接文件。
Motion paused · live status remains current.|动画已暂停，处理状态继续更新。
Delivering document before the next agent starts.|正在传递文件，送达后开始处理。
In sync with live processing. No queued handoffs.|与实际处理同步，无待交接文件。
Document in transit|文件传递中
Receiving document|接收文件中
Document arrived · working|文件已送达，处理中
Review ready|待复核
Processing stopped|处理已停止
Finished this handoff|本次交接完成
Every declaration accounted for.|逐项核对每份申报单。
A calmer workspace for checking dangerous goods declarations against the NOTOC. Your documents stay on your device.|核对危险品申报单与 NOTOC 的工作台。文件保留在您的设备上。
Document intake|文件接收
Drop your DGD here!|请将 DGD 文件放在这里！
Drop your NOTOC here!|请将 NOTOC 文件放在这里！
DGD / AWB source documents|DGD / AWB 原始文件
Choose or drop PDF files|选择或拖放 PDF 文件
NOTOC workbook|NOTOC 工作簿
Choose or drop XLS / XLSX|选择或拖放 XLS / XLSX 文件
Resource management|资源管理
Processing mode|处理模式
Resource Saver (recommended)|节省资源（推荐）
Balanced|均衡模式
Save local recovery checkpoint|保存本地恢复记录
Resume saved check|继续已保存的检查
Clear saved work|清除保存的记录
Check documents|检查文件
Pause after current page|当前页完成后暂停
Open visual verification results ↓|查看可视化核对结果 ↓
Processing details|处理详情
Verification workstation|核对工作台
Detailed comparison and source review|详细核对与原始文件复核
Show|显示
All shipments|全部货物
Requires review|需要复核
Export report|导出报告
Source review|原始文件复核
Close source|关闭原始文件
Original source page|原始文件页面
Local processing · Human review required · Not regulatory approval|本地处理 · 需要人工复核 · 不代表法规批准
Official Ollama installer|Ollama 官方安装程序
OCR specialist|扫描件读取模型
DG interpretation|危险品识别模型
Vision recovery|图像复核模型
Automatic|自动
Automatic (recommended)|自动（推荐）
Detecting installed models…|正在检测已安装模型…
Install / test a local model|安装或测试本地模型
Download / test selected model|下载或测试所选模型
Refresh installed models|刷新已安装模型
Install recommended models|安装推荐模型
Connecting to local AI…|正在连接本地 AI…
No saved check.|没有保存的检查记录。
Reading workbook|读取工作簿
Resource Saver releases the local AI model after each request. Both modes process one page at a time with the same accuracy checks.|节省资源模式在每次请求后释放本地模型。两种模式均逐页处理，核对标准相同。
Checkpoints contain source page previews and extracted cargo data in this browser. Reselect the identical PDFs (same order) and workbook to resume. Clear when finished, especially on shared laptops.|恢复记录在浏览器内保存原始页面预览和提取资料。继续时请选择相同的 PDF（顺序一致）及工作簿。完成后请清除记录，尤其是共享电脑。
Digital PDF first. Local OCR and vision recovery activate automatically when needed. Results always require source review.|优先读取电子 PDF，必要时自动启用本地扫描识别和图像复核。结果必须人工复核原始文件。
Check every original page, including pages with no extracted entries. Provisional fields require confirmation of shipment association and source extraction. Preliminary comparisons are not approval.|请复核每个原始页面，包括未提取到项目的页面。暂定字段需确认货物关联及提取内容。初步核对不代表批准。
I reviewed every source page and confirmed the extraction is complete and accurate.|我已复核所有原始页面，并确认提取完整准确。
Local AI ready · automatic routing enabled.|本地 AI 已就绪，自动选择模型已启用。
Ollama connected. Install a compatible vision model for scanned documents. Digital text can still be processed.|Ollama 已连接。请安装兼容图像模型以读取扫描件。仍可处理电子文字。
Saved check available. Select the same files and choose Resume.|有已保存的检查记录。请选择相同文件并继续。
Saved checkpoint cleared.|已清除恢复记录。
Processing finished. Review the original documents and clear saved work when no longer needed.|处理完成。请复核原始文件，并在不再需要时清除记录。
Source review acknowledged. Resolve remaining discrepancies before operational use.|已确认原始文件复核。实际使用前请解决剩余差异。
Field|字段
Result|结果
Source / remarks|来源 / 备注
Declared groups without row|未列入 NOTOC 的申报项目
Content-linked rows|已匹配内容的行
NOTOC rows without link|未匹配原始文件的 NOTOC 行
Unresolved pages/documents|未解决的页面或文件
Source review not completed.|尚未完成原始文件复核。
Fit|适应页面
Open full page|打开完整页面
Show issues only|仅显示问题
Show full workbook|显示完整工作簿
Cannot verify|无法核实
Discrepancy|不一致
Review difference|差异待复核
Possible source|可能的来源
No confirmed source|未确认来源
Values agree (check link status)|数值一致（请确认匹配状态）
Flight information|航班信息
Confirm the loading and unloading stations.|请确认装载站和卸载站。
Station of Loading|装载站
Station of Unloading|卸载站
Enter two different three-letter airport codes.|请输入两个不同的三字母机场代码。
Cancel|取消
Confirm & Check Documents|确认并检查文件
Stations entered by user (not verified from documents).|站点由用户输入（未经文件核实）。
Processing options|处理选项
Low Memory Mode (recommended)|低内存模式（推荐）
Save progress on this computer|在本机保存进度
Low Memory Mode helps on computers with limited memory. All document checks remain the same.|低内存模式适用于内存有限的电脑。核对标准不变。
Saved work contains cargo information. Select the same files in the same order to resume. Clear saved work when finished.|保存的记录包含货物资料。继续时请按相同顺序选择相同文件。完成后请清除记录。
Review the original documents before using the results.|使用结果前请复核原始文件。
Open verification results ↓|查看核对结果 ↓
Verification results|核对结果
Open Ollama on this computer before checking documents. Contact IT if the connection fails.|检查前请打开本机 Ollama。连接失败时请联系 IT。
Connected. Ready to check documents.|已连接，可以检查文件。
Connected. Install recommended models to read scanned documents.|已连接。请安装推荐模型以读取扫描件。
Connection unavailable. Open Ollama or contact IT.|无法连接。请打开 Ollama 或联系 IT。
Testing connection…|正在测试连接…
Low Memory Mode is active.|低内存模式已启用。
Balanced mode is active.|均衡模式已启用。
Station checks|站点核对
Compared with the stations you entered, not verified against the DGD.|与您输入的站点核对，未依据 DGD 核实。
Matches|相符
Needs attention|需要注意
Stations to review|需复核的站点
View matching stations|查看相符的站点
All checked NOTOC stations match your entries.|已核对的 NOTOC 站点均与您的输入相符。
Station checks were not completed.|站点核对未完成。
Station|站点
Entered|您的输入
Result|结果
Cell|单元格
Remarks|备注
Blank|空白
Wrong station|站点不符
Missing station|缺少站点
Cannot check station|无法核对站点
The station does not match your entry.|站点与您的输入不符。
The NOTOC station is missing.|NOTOC 缺少站点。
Check the station written in the NOTOC.|请复核 NOTOC 所填写的站点。
Loading station field not found.|未找到装载站栏位。
More than one possible loading station. Please check.|找到多个可能的装载站，请复核。
Loading station value not found.|未找到装载站内容。
Unloading station column not found or unclear.|未找到卸载站栏位或栏位不明确。
Unloading station cell is unclear.|卸载站单元格不明确。
No dangerous goods entries found.|未找到危险品条目。
Checking shipment details and stations|正在核对货物资料与站点
Confirmed flight stations|已确认航班站点
Review findings before using the NOTOC.|使用 NOTOC 前请复核检查结果。
NOTOC corrections|NOTOC 待更正项
Missing DG groups|缺少的危险品申报组
Items to review|待复核项
DG rows checked|已核对危险品行
station checks match your input|项站点核对与输入相符
DG groups read|个已读取危险品申报组
No differences found in completed checks. Original document review is still required.|已完成的核对未发现差异，仍需复核原始文件。
Corrections needed|需要更正
Check these NOTOC values against the reference shown.|请根据所示依据核对 NOTOC 内容。
Missing dangerous goods entries|缺少危险品条目
Check the original declaration and add the missing entry only after confirmation.|请核对原始申报单，确认后再补充缺少的条目。
Manual review required|需要人工复核
These items could not be fully verified. They are not confirmed NOTOC errors.|这些项目未能完全核实，并非已确认的 NOTOC 错误。
Source document unreadable|原始文件需要复核
Missing NOTOC entry|NOTOC 缺少条目
Shipment details to review|待复核货物资料
DG details differ|危险品资料不符
Entered station|输入站点
Station is missing in NOTOC.|NOTOC 缺少站点。
Station differs from your input.|站点与您的输入不符。
Station cannot be confirmed.|无法确认站点。
Field|栏位
Fields requiring confirmation|需要确认的栏位
Value agrees; source link needs confirmation.|数值相符，但需确认对应原始文件。
Cannot verify from supplied source.|无法根据提供的原始文件核实。
Confirm the shipment match and original source before making changes.|更改前请确认货物匹配及原始文件。
View original document|查看原始文件
View NOTOC|查看 NOTOC
Station checks use your entered codes. DG checks use the original DGD / AWB. Results are not regulatory approval.|站点依据您输入的代码核对。危险品资料依据原始 DGD / AWB 核对。结果不代表法规批准。
Not stated|未填写
Print summary|打印摘要
View NOTOC and original documents|查看 NOTOC 与原始文件
View all station checks|查看全部站点核对结果
View all DG field comparisons|查看全部危险品栏位核对结果
Review original source pages|复核原始文件页面
Export report data|导出报告数据
Verification results|核对结果
Air Waybill|航空运单
Destination|目的地
Proper Shipping Name|正确运输名称
Technical Name|技术名称
Class / Division|类别 / 项别
Subsidiary Hazard|次要危险性
Packing Group|包装等级
Number of Packages|件数
Quantity|数量
Unit|单位
Net / Gross|净重 / 毛重
Overpack|集合包装
Radioactive Category|放射性类别
Cargo Aircraft Only|仅限货机
Loading Position|装载位置
Check every original page, including pages with no extracted entries. Confirm each shipment against the correct original document.|请核对每一页原始文件，包括未读取到条目的页面，并确认每票货物对应正确的原始文件。
DOCUMENT CHECKING|文件检查`.split('\n').map(x=>x.split('|')));
export function translate(value,lang){return lang==='zh'?(zh[value]??value):value;}
export function initLanguage(){const select=document.getElementById('language');let lang='en';try{lang=localStorage.getItem('dnp-language')==='zh'?'zh':'en';}catch{}select.value=lang;const originals=new WeakMap();const reverse=new Map(Object.entries(zh).map(([a,b])=>[b,a]));
// Only exact application labels; exclude all evidence and workbook containers.
const excluded='[data-original],#files,#viewer-title,#viewer-image,#pages,#results,#workstation,#mapping,#jobs,.office-file,.office-log,.creator-brand,script,style,code';
function visit(root){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement?.closest(excluded))continue;const raw=n.nodeValue,trim=raw.trim();let original=originals.get(n);if(!original||trim!==original&&trim!==zh[original])original=reverse.get(trim)??trim;if(!zh[original])continue;originals.set(n,original);const next=raw.replace(trim,translate(original,lang));if(next!==raw)n.nodeValue=next;}}
const apply=()=>{document.documentElement.lang=lang==='zh'?'zh-CN':'en';visit(document.body);};select.onchange=()=>{lang=select.value;try{localStorage.setItem('dnp-language',lang);}catch{}apply();};const observer=new MutationObserver(()=>apply());observer.observe(document.body,{subtree:true,childList:true,characterData:true});apply();}
