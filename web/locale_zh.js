// Translate interface text only. Prompt contents and API values stay untouched.
const messages = Object.fromEntries(`
H3 Prompt Writer	H3 提示词助手
H3 Video	H3 视频
Music 3	Music 3 音乐
T2VA	文生视频 T2VA
I2VA	图生视频 I2VA
FL2VA	首尾帧 FL2VA
L2VA	尾帧 L2VA
Reference	参考生成
Images	图片
Video	视频
Audio	音频
Generate	生成
Text to video	文生视频
Image to video	图生视频
First & last frame	首尾帧
Last frame	尾帧
First frame	首帧
Images, video & audio	图片、视频与音频
Describe the scene. No reference media is required.	描述想要的场景，无需参考素材。
The opening image anchors subject, framing and visual style.	使用首帧确定主体、构图和视觉风格。
Define the visual transition between the opening and closing frames.	描述从首帧过渡到尾帧的画面变化。
The final image defines where the generated shot must arrive.	使用尾帧确定镜头最终的画面。
Add up to 9 images, 3 videos and 3 audio files.	最多添加 9 张图片、3 段视频和 3 段音频。
Official guides	官方指南
Loading guides…	正在加载指南…
Settings	设置
Writer workspace	写作工作区
Generation mode	生成模式
Generated prompt	生成的提示词
Generated result	生成结果
Generated Caption	生成的音乐描述
Generated caption	生成的音乐描述
Generate prompt	生成提示词
Generate caption	生成音乐描述
Copy prompt	复制提示词
Copy caption	复制音乐描述
Undo	撤销
Redo	重做
Media	参考素材
Media panel	素材面板
Media actions	素材操作
Actions	操作
ADD TO WORKFLOW	添加到工作流
Compose	拼图
Create collage	创建拼图
Save text draft	保存文字草稿
Load text draft	载入文字草稿
Save draft	保存草稿
Load draft	载入草稿
Download JSON	下载 JSON
Open JSON	打开 JSON
Clear media	清空素材
Clear prompts	清空提示词
Clear all	全部清空
Keep prompts	保留提示词
Keep media	保留素材
Media and prompts	素材与提示词
Duration	时长
seconds	秒
Aspect ratio	画面比例
Square	正方形
Portrait	竖幅
Landscape	横幅
Vertical	竖屏
Widescreen	宽屏
Ultrawide	超宽屏
Creative brief	创作需求
Describe what should happen in the video	描述视频中要发生的事情
Music brief	音乐创作需求
Describe the sound, vocals, mood, arrangement or production	描述音色、人声、情绪、编曲或制作风格
Lyrics	歌词
Optional	可选
optional	可选
optional before connect	连接前可不填
Refine	润色
Refine prompt	润色提示词
Refine caption	润色音乐描述
Refine lyrics	润色歌词
Refine Lyrics with the selected prompt model	使用所选模型润色歌词
Refine with local LLM	使用本地大模型润色
Create new Lyrics or rewrite the current text	创作新歌词或改写当前歌词
Use Music Brief	使用音乐创作需求
Leave Lyrics empty to create new lyrics, or describe how to rewrite the existing lyrics.	歌词留空可创作新歌词；也可以描述如何改写现有歌词。
Restore previous	恢复上一次内容
Restore original	恢复原文
Remove generated	移除生成内容
Cancel	取消
Describe only what should change	只描述需要修改的部分
Describe the musical change	描述需要调整的音乐效果
No media re-upload	无需重新上传素材
Lyrics stay separate	歌词单独保留
For example: make the camera movement slower and keep the ending more ambiguous.	例如：放慢镜头移动，让结尾更含蓄。
System prompt	系统提示词
System Prompt	系统提示词
Caption	音乐描述
Create and refine Lyrics	创作与润色歌词
Instructions used to create and refine the structured Music 3 caption.	用于生成和润色 Music 3 结构化音乐描述的指令。
Instructions used to create new Lyrics or rewrite the current Lyrics.	用于创作新歌词或改写现有歌词的指令。
Default	默认
Custom	自定义
Unavailable	不可用
Edit	编辑
Back	返回
Reset to default	恢复默认
Free ComfyUI VRAM	释放 ComfyUI 显存
Unload models held by ComfyUI without clearing cached workflow results	卸载 ComfyUI 中驻留的模型，保留工作流结果缓存
Thinking	思考模式
Thinking level	思考等级
Keep model loaded	保持模型加载
Keep the prompt model in VRAM for the next prompt	将提示词模型保留在显存中，供下次使用
Auto VRAM	自动管理显存
Notice	提示
Technical details	技术详情
Other verified models	其他已验证模型
Recommended GGUF and projector pairs	推荐的 GGUF 模型与视觉投影文件组合
Close verified models	关闭已验证模型列表
Open model settings	打开模型设置
Prompt model	提示词模型
Scanning models…	正在扫描模型…
Runtime · Auto	运行配置 · 自动
Runtime	运行配置
Inference	推理
Provider	模型后端
Inference provider	推理后端
Inference, runtime and prompt behavior	推理、运行配置与提示词行为
Back to Generate	返回生成界面
Simple local model service	简单易用的本地模型服务
Direct GGUF	直接加载 GGUF
Models installed in ComfyUI	ComfyUI 中已安装的模型
External llama.cpp	外部 llama.cpp
External server	外部服务
llama.cpp or Strata	llama.cpp 或 Strata
API providers	API 服务
OpenAI-compatible local or remote API	兼容 OpenAI 协议的本地或远程 API
Model	模型
Installed models	已安装模型
Installed model	已安装模型
Select Model	选择模型
Refresh	刷新
Model loaded	模型已加载
Local GGUF · llama-cpp-python	本地 GGUF · llama-cpp-python
Connection	连接
External llama.cpp server	外部 llama.cpp 服务
Context	上下文长度
Auto	自动
Enter tokens	输入 token 数
tokens	token 数
Advanced settings	高级设置
KV cache	KV 缓存
Generation budget	生成 token 上限
Reasoning effort	思考强度
Direct GGUF runtime settings are applied to the next request.	直接加载 GGUF 的运行配置将在下次请求生效。
Prompt behavior · shared by all providers	提示词行为 · 所有后端共用
Standard	标准模式
Reference mode	参考生成模式
Instructions used by T2VA, I2VA, FL2VA and L2VA.	用于文生视频、图生视频、首尾帧和尾帧模式的指令。
Instructions used by Reference mode.	用于参考生成模式的指令。
Official MiniMax guides are applied separately and are not modified.	MiniMax 官方指南会单独应用，不会被修改。
Instructions used by Reference mode. Official MiniMax guides are applied separately and are not modified.	用于参考生成模式的指令。MiniMax 官方指南会单独应用，不会被修改。
Instructions used by T2VA, I2VA, FL2VA and L2VA. Official MiniMax guides are applied separately and are not modified.	用于文生视频、图生视频、首尾帧和尾帧模式的指令。MiniMax 官方指南会单独应用，不会被修改。
Official writes full standalone MiniMax H3 prompts using the Base guide or Reference guide for the effective media. Multi-chunk generation uses one internal semantic planning call, then one generation call per requested chunk. Continuity comes from current neighboring prompts. Format issues get at most one correction. Previous versions stay in Undo.	官方格式会根据实际使用的素材，按基础指南或参考指南为每段撰写独立、完整的 H3 提示词。多段生成先进行一次内部语义规划，再逐段生成；相邻提示词用于维持连续性。格式问题最多修正一次，旧版本可通过“撤销”恢复。
Compact writes standalone natural-language video descriptions followed by overall_soundscape and non_diegetic_music. Media roles and local timing still apply. Multi-chunk generation uses one internal semantic planning call, then one generation call per requested chunk. Continuity comes from current neighboring prompts. Format issues get at most one correction. Previous versions stay in Undo.	精简格式为每段生成独立的自然语言视频描述，随后附上 overall_soundscape 和 non_diegetic_music 字段。素材角色与段内时间仍然生效。多段生成先进行一次内部语义规划，再逐段生成；相邻提示词用于维持连续性。格式问题最多修正一次，旧版本可通过“撤销”恢复。
Restore default drafts	恢复默认草稿
Click again to confirm	再次点击确认
Additional settings	其他设置
Hide H3 button	隐藏 H3 悬浮按钮
Desktop notifications	桌面通知
Desktop notifications are unavailable at this browser address.	当前浏览器地址不支持桌面通知。
Notifications are blocked. Allow them in your browser site settings.	通知已被阻止，请在浏览器的网站设置中允许通知。
Notify when generation finishes or fails while the tab is hidden.	切换到其他标签页后，在生成完成或失败时通知你。
Media Composer	素材拼图
Media Editor	素材编辑器
Media inspector	素材查看器
Close	关闭
Close (Esc)	关闭（Esc）
Close composer	关闭拼图工具
Close editor	关闭编辑器
Unapplied changes	有尚未应用的修改
Keep	保留
Discard	放弃修改
Source media	原始素材
Decoded source frame	解码后的源视频帧
Media representation	供模型分析的素材图
Crop aspect ratio	裁剪比例
Crop rectangle. Drag to move or use arrow keys.	裁剪框：拖动或使用方向键移动。
Free	自由
Original	原始比例
Snap ×32	对齐到 32 像素
Loop	循环播放
Play or pause	播放或暂停
Previous frame	上一帧
Next frame	下一帧
Download current frame with draft crop	下载按当前裁剪设置处理的视频帧
Download current frame	下载当前帧
Add current frame with draft crop as Picture	将按当前设置裁剪的视频帧添加为参考图
Add current frame as Picture	将当前帧添加为参考图
Download audio and add to workspace	下载音频并添加到工作区
Download audio and add to workspace (2-15 seconds). Writer does not analyze sound. Connect the WAV separately in H3 and describe its role in the Brief.	下载音频并添加到工作区（2–15 秒）。助手不分析声音，请在 H3 中单独连接 WAV，并在创作需求中说明其用途。
Set Start	设为起点
Set End	设为终点
Source playhead	源素材播放位置
Drag trim start	拖动裁剪起点
Drag trim end	拖动裁剪终点
What the model sees	模型看到的内容
Applied media	已应用的素材
First + last frame	首帧与尾帧
Resample	重新抽帧
Choose a new sampled frame set; Apply to prepare it	重新选择采样帧，点击“应用”后处理
Custom frame count	自定义抽帧数量
Frames	帧数
Reset edits	重置编辑
Download	下载
Apply	应用
Preparing browser-compatible source…	正在准备浏览器兼容的素材…
Sources	素材来源
All	全部
Available media	可用素材
Add Pictures or Video sheets to compose.	添加图片或视频抽帧图以开始拼图。
Click or drag Pictures or Video sheets from the left.	点击或拖入左侧的图片、视频抽帧图。
Click or drag onto canvas. Pictures keep their full frame; Videos use the prepared analysis sheet.	点击或拖到画布上。图片保留完整画面，视频使用已准备好的抽帧分析图。
Arrange	布局
Arrange & Canvas	布局与画布
Reset layout	重置布局
Restore arrangement and media sizes; keep sources and captions	恢复布局和素材尺寸，保留源素材与说明文字
Auto arrange	自动布局
2 cols	2 列
3 cols	3 列
Grid	网格
Gap	间距
Snap to edges & center	吸附到边缘与中心
Canvas	画布
Canvas is empty	画布为空
On canvas	画布上的素材
No items on canvas.	画布上暂无素材。
Fit	适应画布
Reset zoom to fit; wheel to zoom, middle-drag to pan	恢复适应画布；滚轮缩放，按住鼠标中键拖动平移
Output	输出
MP	百万像素
Dimensions	尺寸
Output megapixels	输出百万像素数
Output width	输出宽度
Output height	输出高度
Placement	摆放
Add caption	添加说明文字
Add a caption…	添加说明文字…
Remove caption	移除说明文字
Reset media size preference	重置素材尺寸偏好
Collage preview	拼图预览
Copy PNG	复制 PNG
Create a new Picture	创建新参考图
Compose a new Picture	创建拼图参考图
Zero crop · source aspect locked	不裁剪 · 锁定素材原始比例
Add media first	请先添加素材
Drop files here	将文件拖到这里
Drop files or paste an image	拖入文件或按 Ctrl+V 粘贴图片
Select media	选取素材
Choose from imported images	从已导入的图片选取
Selected images	已选图片
Add selected images	添加所选图片
Search images	搜索图片
Show more images	显示更多图片
No matching images.	没有匹配的图片。
Image limit reached	图片数量已达上限
Remove a reference or paste fewer images.	请移除一张参考图或减少粘贴的图片数量。
Current workflow	当前工作流
Imported images	已导入的图片
Loading ComfyUI images…	正在读取 ComfyUI 图片列表…
No imported ComfyUI images found.	没有找到已导入的 ComfyUI 图片。
Reading ComfyUI images…	正在读取 ComfyUI 图片…
Could not add the selected images.	无法添加所选图片。
Could not list ComfyUI images.	无法获取 ComfyUI 图片列表。
Could not read the selected ComfyUI image.	无法读取所选的 ComfyUI 图片。
The selected file is not a supported image.	所选文件不是支持的图片格式。
Add media in Prompt Writer to use it here.	先在提示词助手中添加素材，即可在这里使用。
Prompt Writer media	提示词助手素材
Open Prompt Writer	打开提示词助手
Move media panel	移动素材面板
Close media panel	关闭素材面板
Drag media to the canvas to add it, or onto a compatible loader to replace its file.	将素材拖到工作流画布以添加节点，或拖到兼容的加载节点上替换文件。
Original or latest Applied media · no auto-sync	使用原始素材或最后应用的版本 · 不自动同步
Sending media to workflow…	正在将素材添加到工作流…
Media sent. Later Writer edits will not change this loader.	素材已发送。之后在助手中编辑不会影响此加载节点。
Media transfer failed.	素材传输失败。
Trim required	需要裁剪
image	图片
video	视频
audio	音频
Sequence	分段生成
Single	单段生成
DEFAULT H3	标准 H3
CHUNKED PROMPTS	分段提示词
New chunk duration	新分段时长
Applies to the next Add chunk; existing chunks keep their durations	用于下次添加的分段；已有分段的时长不变
Sequence media	分段参考素材
Add a first frame, last frame, or references to guide the sequence. In the Creative Brief, refer to them as first frame, last frame, or reference 1; inside chunks, use the shown <Picture N> tag.	添加首帧、尾帧或参考素材。在创作需求中可称为首帧、尾帧或参考素材 1；分段内使用界面显示的 <Picture N> 标签。
Describe the whole sequence, including absolute times	描述完整片段及各个动作发生的时间
At around 15 seconds she stands up…	例如：大约在第 15 秒，她站起身来…
Sequence Instructions	分段生成指令
Sequence output format	分段输出格式
Official	官方格式
Compact	精简格式
Restore default	恢复默认
Generated sequence	生成的分段
Reader	阅读视图
Copy all prompts	复制全部提示词
Copy format	复制格式
Prompts only	仅提示词
Shape your copied text	设置复制文本的格式
Reset	重置
Format examples	格式示例
Divider	分隔线
Time ranges	时间范围
Numbered	编号
Chapters	章节
For each chunk	每段内容
Chunk template	分段模板
Between chunks	段间分隔符
Use \\n for a line break	使用 \\n 换行
Nothing added	未添加
Add chunk	添加分段
Choose from Media Store or drop media here	从素材库选择，或将素材拖到这里
Remove media from here	移除此处的素材
References	参考素材
Reference type	参考类型
Chunk conditioning	分段条件
Prompt needs attention	提示词需要检查
Model output needs review	请检查模型输出
The model could not finish formatting this prompt	模型未能完成此提示词的格式整理
Shorten chunk by one second	将此段缩短 1 秒
Lengthen chunk by one second	将此段延长 1 秒
Delete chunk	删除分段
Optional direction for this chunk…	此段的补充要求（可选）…
Used whenever AI writes or refines this chunk.	每次 AI 生成或润色此段时使用。
The generated H3 prompt will appear here	生成的 H3 提示词将显示在这里
Regenerate	重新生成
Undo AI replacement	撤销 AI 替换
Redo AI replacement	重做 AI 替换
Generating sequence	正在生成分段
Completed prompts are kept as each chunk finishes	每段完成后会保留已生成的提示词
Host URL	主机地址
Server URL	服务地址
API base URL	API 基础地址
API key	API 密钥
Model ID	模型 ID
Connect	连接
Connect & test	连接并测试
Connecting…	正在连接…
Disconnect	断开连接
Check now	立即检查
Checking…	正在检查…
Checking Ollama…	正在检查 Ollama…
Checking llama-cpp-python…	正在检查 llama-cpp-python…
Vision	视觉支持
Vision projector	视觉投影文件
Choose a compatible projector…	选择匹配的视觉投影文件…
Several projectors match this model. Choose the intended file.	检测到多个匹配的视觉投影文件，请选择要使用的文件。
Text-only model · T2VA and Music3 available	纯文本模型 · 可用于文生视频和 Music 3
No compatible local model found	未找到兼容的本地模型
No compatible model found	未找到兼容的模型
No compatible Direct GGUF model	没有兼容的直接加载 GGUF 模型
No compatible prompt model	没有兼容的提示词模型
Add a compatible prompt model	添加兼容的提示词模型
Model needs attention	模型配置需要检查
Model and projector download pairs	配套模型与视觉投影文件
Keep compatible model GGUFs and their vision projector together. One projector can serve several quant files from the same model family.	请将匹配的 GGUF 模型与视觉投影文件放在一起。同系列模型的多个量化版本可以共用一个投影文件。
Open the two verified Hugging Face pages, download both files, then place them in:	打开两个已验证的 Hugging Face 页面，下载模型和投影文件，并放到：
Model file ↗	模型文件 ↗
Projector file ↗	视觉投影文件 ↗
Files ↗	文件列表 ↗
Browse verified models	浏览已验证模型
Other tested models	其他已测试模型
Choose another tested model	选择其他已测试模型
Choose a model for your GPU	根据显卡选择模型
Fits the detected total VRAM tier	符合检测到的总显存档位
Detected	检测结果
Known context	已知上下文长度
Scan details	扫描详情
Runtime update required	需要更新运行环境
Direct GGUF needs an additional native runtime. Ollama and API providers work without it.	直接加载 GGUF 需要额外安装本地运行库。Ollama 和 API 后端无需此运行库。
llama-cpp-python is installed, but the runtime is not usable.	已安装 llama-cpp-python，但运行库不可用。
llama-cpp-python is not installed.	尚未安装 llama-cpp-python。
Installation guide ↗	安装指南 ↗
Troubleshooting guide ↗	故障排查指南 ↗
Troubleshooting ↗	故障排查 ↗
Get Ollama	下载 Ollama
Start Ollama	启动 Ollama
Ollama is ready	Ollama 已就绪
Ollama could not be inspected	无法检查 Ollama 状态
Ollama is running, but no installed model reports both vision and text generation support.	Ollama 正在运行，但已安装模型中没有同时支持视觉和文本生成的模型。
Install the official Ollama app, open it once, then return here. This page will detect it automatically.	安装并启动官方 Ollama 应用后返回这里，页面会自动检测服务。
Keep the default URL for Ollama on this computer. Remote hosts must allow connections from this machine.	本机 Ollama 使用默认地址即可。远程主机必须允许此服务器连接。
Need models on another drive?	需要将模型存到其他磁盘？
Copy a command and run it in Terminal or PowerShell. Select Refresh after the pull completes.	复制命令并在终端或 PowerShell 中运行，下载完成后点击“刷新”。
Copy a command and run it in Terminal or PowerShell. This page detects the model automatically.	复制命令并在终端或 PowerShell 中运行，页面会自动检测模型。
Use “Keep model loaded” on the Generate page to control whether Ollama retains this model after each request.	在生成界面使用“保持模型加载”，控制 Ollama 是否在请求结束后保留模型。
Localhost only. Context and KV cache stay server-managed. Model lifecycle controls are available for Strata and llama.cpp routers.	仅限本机。上下文和 KV 缓存由服务端管理，Strata 和 llama.cpp 路由服务支持模型加载和卸载。
Required when the server lists multiple models	服务提供多个模型时必填
Choose from provider list or enter an exact ID	从服务商列表中选择，或填写准确的模型 ID
Endpoint accepts image_url inputs	接口支持 image_url 图片输入
OpenAI-compatible	兼容 OpenAI 协议
One shared Chat Completions backend. Provider-specific fields are applied by the selected preset.	共用 Chat Completions 后端，所选预设会应用服务商专用参数。
Paste key for this session	粘贴本次会话使用的密钥
Blank reuses the key held in server memory	留空则复用服务端内存中已有的密钥
Create or manage key ↗	创建或管理密钥 ↗
Pricing ↗	价格说明 ↗
Data policy ↗	数据政策 ↗
What leaves this computer	哪些内容会发送到外部
The key is sent once to the local H3 backend, kept only in memory, and never saved in localStorage.	密钥只会发送给本地 H3 后端，保存在内存中，不会写入浏览器本地存储。
The provider receives your brief, H3 instructions, prepared images and one derived contact sheet per video in the current manifest. Original videos and audio bytes are not uploaded.	服务商会收到创作需求、H3 指令、处理后的图片，以及当前素材清单中每段视频的抽帧拼图。不会上传原始视频或音频文件。
OpenRouter forwards the request to an upstream model provider with its own data policy.	OpenRouter 会将请求转发给上游模型服务商，其数据政策由该服务商另行规定。
Public endpoints require HTTPS; loopback and private LAN addresses may use HTTP.	公网接口必须使用 HTTPS；本机回环和局域网地址可以使用 HTTP。
Stop aborts H3's connection. The remote provider may continue processing or billing.	停止会中断 H3 的连接，远程服务商仍可能继续处理或计费。
Sampling · provider defaults	采样参数 · 使用服务商默认值
Save sampling	保存采样参数
Reset to provider defaults	恢复服务商默认值
Leave a field empty to use the provider default. Changes apply to the next Generate or Refine request.	留空表示使用服务商默认值，修改将在下次生成或润色时生效。
This provider/model uses managed sampling or does not advertise supported controls.	此服务商或模型自动管理采样，或未声明支持可调参数。
Temperature	温度
Top K	Top K 采样
Top P	Top P 采样
Presence penalty	存在惩罚
Frequency penalty	频率惩罚
Provider managed	服务商自动管理
Gemini manages the reasoning and output budget. Higher levels can use more tokens and take longer.	Gemini 自动管理思考与输出预算。更高等级可能消耗更多 token、耗时更长。
Minimal	最低
Low	低
Medium	中
High	高
Running	运行中
Releasing…	正在释放…
Unloading…	正在卸载…
Loading model	正在加载模型
Contacting provider	正在连接服务商
Loading draft	正在载入草稿
Freeing VRAM	正在释放显存
Preparing ComfyUI memory for the prompt model	正在为提示词模型准备 ComfyUI 显存
Stopping & unloading	正在停止并卸载
Cancelling the request and unloading its prompt model	正在取消请求并卸载提示词模型
Cancelling	正在取消
Cancelling…	正在取消…
Stopping after the current token	将在当前 token 生成后停止
Refining…	正在润色…
Creating…	正在创作…
Refining lyrics	正在润色歌词
Creating lyrics	正在创作歌词
Refining prompt	正在润色提示词
Generating	正在生成
Loading	正在加载
Preparing media	正在准备素材
Processing media	正在处理素材
Thinking…	正在思考…
Writing prompt	正在撰写提示词
Generating prompt	正在生成提示词
Finishing	正在完成
Complete	已完成
Ready	就绪
Copied	已复制
Copy	复制
Saved	已保存
Remove	移除
Replace	替换
Refresh models	刷新模型列表
Start from a text description	从文字描述开始
T2VA does not use reference media	文生视频模式不使用参考素材
Wait for the current Writer request to finish.	请等待当前助手请求完成。
Remove a Picture before adding the composition.	请先移除一张参考图，再添加拼图。
Remove a reference before adding the composition.	请先移除一个参考素材，再添加拼图。
Free ComfyUI VRAM & retry	释放 ComfyUI 显存并重试
Try again	重试
Official download ↗	官方下载 ↗
Official instructions ↗	官方说明 ↗
Music Caption Rewriter	音乐描述改写指南
Official MiniMax Music 3 guide	MiniMax Music 3 官方指南
Open H3 Prompt Writer	打开 H3 提示词助手
Open H3 Prompt Writer · drag to move	打开 H3 提示词助手 · 拖动可移动
Prompt Writer media over workflow	在工作流上方打开素材面板
Switch to light theme	切换浅色主题
Switch to dark theme	切换深色主题
Enter fullscreen	进入全屏
Exit fullscreen	退出全屏
Interface Size	界面大小
Interface size	界面大小
Insert reference at text cursor	在光标处插入参考标签
Close ComfyUI, run this from your ComfyUI Portable folder containing	关闭 ComfyUI，在包含以下目录的 ComfyUI 便携版文件夹中运行此命令：
, then restart ComfyUI.	，然后重启 ComfyUI。
Ollama manages one global model store. Set	Ollama 使用统一的模型存储目录。请设置
before pulling a model, then restart Ollama.	后重启 Ollama，再下载模型。
+ Add model	+ 添加模型
− Hide models	− 隐藏模型
API connection failed	API 连接失败
API models refreshed	API 模型列表已刷新
API provider disconnected	已断开 API 服务
API · Provider managed	API · 服务商自动管理
Add a Picture or Video first	请先添加图片或视频
Add a revision note	添加修改要求
Add an instruction or include a Music Brief to create new Lyrics.	请填写创作要求或音乐创作需求，以生成新歌词。
Add audio	添加音频
Add image	添加图片
Add media	添加素材
Add video	添加视频
Add media to set output	添加素材后设置输出
Add this media to Sequence Media first.	请先将此素材添加到分段参考素材中。
Add this media to the current chunk first.	请先将此素材添加到当前分段中。
Applied Picture	已应用的参考图
Applied media is no longer available.	已应用的素材不再可用。
Applies to the next API request.	将在下次 API 请求生效。
Audio added	音频已添加
Auto VRAM could not prepare memory	自动显存管理未能完成准备
Auto VRAM release timed out. Queue will continue.	自动释放显存超时，队列将继续执行。
Strata model release could not be confirmed in time.	未能及时确认 Strata 已卸载模型。
Queue blocked until Strata releases its model	等待 Strata 卸载模型，工作流未提交
Strata is running or has queued requests. Try again when it is idle.	Strata 正在处理请求或有请求排队，请等它空闲后重试。
Auto VRAM: Queue continuing	自动显存管理：队列继续执行
Automatically frees ComfyUI VRAM before Prompt Writer generation. Direct GGUF, local Ollama, Strata, and lifecycle-capable External llama.cpp routers also release their selected models before ComfyUI Queue.	生成提示词前自动释放 ComfyUI 显存。提交 ComfyUI 队列前，会卸载 Writer 托管的 GGUF、本地 Ollama、Strata 或 llama.cpp 路由模型。
Available after the active Writer request finishes	当前助手请求完成后可用
Available controls come from the model's reported capabilities.	可调参数依据模型声明的能力显示。
Cancel failed	取消失败
Cancel the active request and unload its prompt model	取消当前请求并卸载提示词模型
Canvas position is unavailable.	无法获取画布位置。
Caption copied	音乐描述已复制
Caption generated	音乐描述已生成
Choose a local model, connect llama.cpp, or configure an API provider.	请选择本地模型、连接 llama.cpp，或配置 API 服务。
Choose a ready image for frames, or ready media for references.	请选择已准备好的图片作为首尾帧，或选择已准备好的素材作为参考。
Choose a supported H3 Writer draft JSON file.	请选择受支持的 H3 助手草稿 JSON 文件。
Clear failed	清空失败
Clipboard access was denied.	剪贴板访问被拒绝。
Select the text and copy it manually.	请选择文本并手动复制。
ComfyUI Queue started while VRAM was being prepared. Writer generation did not start.	准备显存时 ComfyUI 队列已启动，因此未开始生成提示词。
ComfyUI VRAM release requested	已请求释放 ComfyUI 显存
ComfyUI VRAM released	ComfyUI 显存已释放
ComfyUI could not create this media loader.	ComfyUI 无法创建此素材加载节点。
ComfyUI did not confirm that workflow models released VRAM. Writer generation did not start.	未能确认工作流模型已释放显存，因此未开始生成提示词。
ComfyUI is busy. Wait for the workflow queue to finish.	ComfyUI 正忙，请等待工作流队列执行完毕。
ComfyUI memory state could not be confirmed.	无法确认 ComfyUI 显存状态。
Command copied	命令已复制
Compatibility comes from Ollama model metadata. It is not a quality guarantee for H3 prompts.	兼容性根据 Ollama 模型元数据判断，不代表 H3 提示词质量已经验证。
Compatible · not yet H3-tested	兼容 · 尚未进行 H3 测试
Composer control position	拼图工具控件位置
Composer failed	拼图失败
Composition copied as PNG.	拼图已作为 PNG 复制。
Connect to a local llama.cpp or Strata server	连接本机的 llama.cpp 或 Strata 服务
Connected. Enter an exact model ID or refresh the model list.	已连接。请输入准确的模型 ID，或刷新模型列表。
Connection failed	连接失败
Connected	已连接
Configured	已配置
Offline	离线
Not connected	未连接
Reconnect	重新连接
Copy failed	复制失败
Could not encode composed Picture.	无法编码拼图图片。
Could not read Writer media.	无法读取助手中的素材。
Creating previews and the ordered contact sheet…	正在生成预览和按顺序排列的抽帧图…
Crop and trim applied. The original source is preserved.	裁剪和截取已应用，原始素材已保留。
Custom endpoints may reject parameters their model does not support. Clear that field if the provider rejects it.	自定义接口可能拒绝模型不支持的参数；如被拒绝，请清空对应字段。
Default drafts restored	默认草稿已恢复
Describe how the existing Lyrics should change.	描述现有歌词需要如何修改。
Describe the Lyrics	描述歌词要求
Direct model unloaded	直接加载的模型已卸载
Draft file is too large (maximum 2 MB).	草稿文件过大，最大为 2 MB。
Draft loaded	草稿已载入
Drop on a loader that accepts files and is not already uploading.	请拖到支持文件、且当前未在上传的加载节点上。
Drop on the workflow canvas or a compatible media loader.	请拖到工作流画布或兼容的素材加载节点上。
Edits saved	修改已保存
Edits undone	修改已撤销
Everything cleared	已全部清空
External model unloaded	外部模型已卸载
External server	外部服务
External server disconnected	外部服务已断开
Finish the current media transfer first.	请先完成当前素材传输。
For example: keep the verses sparse and let the final chorus open wider.	例如：保持主歌简洁，让最后一遍副歌更加开阔。
Free VRAM could not be measured.	无法测量剩余显存。
GPU memory used by the prompt model was released.	提示词模型占用的显存已释放。
GPU offload available	支持 GPU 加速
GPU offload unavailable	GPU 加速不可用
Generate sequence	生成全部分段
Regenerate sequence	重新生成全部分段
Generated Lyrics removed	生成的歌词已移除
Generation cancelled	生成已取消
Generation failed	生成失败
Generation failed. Open Writer for details.	生成失败，请打开提示词助手查看详情。
Generation finished. Your prompt is ready.	生成完成，提示词已准备好。
Generic OpenAI-compatible	通用 OpenAI 兼容接口
Google API	Google API 服务
OpenAI API	OpenAI API 服务
Multi-provider gateway	多服务商网关
Guide unavailable	指南不可用
H3 Reference requires 2–15 s	H3 参考素材需要为 2–15 秒
H3 Reference requires 2–15 s. Edits can still be applied.	H3 参考素材需要为 2–15 秒，当前仍可应用编辑。
H3 button hidden	H3 按钮已隐藏
Image clipboard is not available in this browser.	当前浏览器不支持图片剪贴板。
Install the official Ollama app, then return here.	请安装官方 Ollama 应用后返回这里。
Invalid Ollama host	Ollama 地址无效
Invalid Sequence output format.	分段输出格式无效。
Invalid draft duration.	草稿时长无效。
Invalid draft settings.	草稿设置无效。
Invalid or oversized draft text.	草稿文本无效或过长。
Large model · measure locally	大型模型 · 请在本机测量资源占用
Load text draft?	载入文字草稿？
Loading source…	正在加载源素材…
Local service	本地服务
Remote service	远程服务
local service	本地服务
Looking for the local service and installed models.	正在查找本地服务和已安装模型。
Looking for the selected service and installed models.	正在查找所选服务和已安装模型。
Lyrics created	歌词已生成
Lyrics kept	歌词已保留
Lyrics request cancelled	歌词请求已取消
Lyrics request failed	歌词请求失败
Lyrics request failed. Open Writer for details.	歌词请求失败，请打开提示词助手查看详情。
Lyrics request finished.	歌词请求已完成。
Lyrics rewritten	歌词已改写
Media applied	素材已应用
Media changed during drag. Drag the current version again.	拖动期间素材已改变，请重新拖动当前版本。
Media cleared	素材已清空
Media editor control position	素材编辑器控件位置
Media file details are unavailable. Restart ComfyUI and refresh Writer.	无法获取素材文件详情，请重启 ComfyUI 并刷新助手。
Media filename is unavailable.	无法获取素材文件名。
Media is not included. Reattach and assign the original references before generating.	草稿不包含素材文件，生成前请重新添加并分配原始参考素材。
Media panel unavailable	素材面板不可用
Media tool unavailable	素材工具不可用
Media, Creative Brief and generated prompt were removed.	已移除素材、创作需求和生成的提示词。
Media, Music Brief and generated caption were removed. Lyrics were kept.	已移除素材、音乐创作需求和生成的音乐描述，歌词已保留。
Missing media	缺少素材
Missing media tags are marked in your Single text. Replace or remove them before Generate or Refine.	单段文本中已标出缺失的素材标签，请在生成或润色前替换或移除。
Model cleanup	模型清理
Model path copied	模型路径已复制
Model refresh failed	模型刷新失败
Model scan failed	模型扫描失败
Model setup is incomplete	模型配置尚未完成
Models refreshed	模型列表已刷新
More context is needed	需要更大的上下文长度
Music 3 Caption is using its built-in system prompt.	Music 3 音乐描述正在使用内置系统提示词。
Music 3 Lyrics is using its built-in system prompt.	Music 3 歌词正在使用内置系统提示词。
Native runtime compatibility check failed	本地运行库兼容性检查失败
Native runtime configuration issue	本地运行库配置有问题
Needs setup	需要配置
No ComfyUI models loaded	ComfyUI 未加载模型
No compatible vision projector is active.	没有可用的匹配视觉投影文件。
No immediate VRAM change was detected. No workflow model may be loaded, or an active workflow must finish first.	暂未检测到显存变化，可能未加载工作流模型，或需等待正在执行的工作流完成。
No prompt model	没有提示词模型
No prompt model selected	尚未选择提示词模型
Not enough free VRAM	可用显存不足
Not started	尚未开始
Queued	排队中
Repairing…	正在修正…
Failed	失败
Cancelled	已取消
Stopped	已停止
Ollama check failed	Ollama 检查失败
Ollama context is planned automatically. Generation budget applies to the next request, including thinking.	Ollama 自动规划上下文；生成 token 上限将在下次请求生效，包含思考部分。
Ollama host checked	Ollama 主机已检查
Ollama host updated	Ollama 主机已更新
Ollama is installed, but its local service is not responding. Open the Ollama app; this page checks automatically.	已安装 Ollama，但本地服务没有响应。请启动 Ollama 应用，页面会自动检查。
Ollama is not installed	尚未安装 Ollama
Ollama is not running	Ollama 未运行
Ollama model unloaded	Ollama 模型已卸载
Ollama · local service	Ollama · 本地服务
Open Media panel	打开素材面板
Open Settings to configure	打开设置进行配置
Open Writer from the Comfy menu → Extensions → H3 Prompt Writer → Open H3 Prompt Writer.	可从 Comfy 菜单 → 扩展 → H3 提示词助手 → 打开 H3 提示词助手进入。
Open the Ollama app, wait for its local service to start, then select Check now again.	请启动 Ollama，等待本地服务启动后再次点击“立即检查”。
Paste it into PowerShell or CMD from the ComfyUI portable folder.	请在 ComfyUI 便携版目录中打开 PowerShell 或 CMD，再粘贴命令。
Picture added	参考图已添加
Place the cursor in a chunk field first.	请先将光标放到分段输入框中。
Place the cursor in a chunk field or Creative Brief first.	请先将光标放到分段输入框或创作需求中。
Previous Lyrics restored	已恢复上一次歌词
Previous prompt restored	已恢复上一次提示词
Processing references	正在处理参考素材
Projector selection	视觉投影文件选择
Prompt Writer could not confirm that its models released VRAM.	提示词助手无法确认其模型已释放显存。
Prompt Writer could not release its local model.	提示词助手无法释放本地模型。
Prompt Writer could not stop and unload its local model.	提示词助手无法停止并卸载本地模型。
Prompt Writer could not unload its local model.	提示词助手无法卸载本地模型。
Prompt completed	提示词已完成
Prompt copied	提示词已复制
Prompt generated	提示词已生成
Prompt generated with a format warning	提示词已生成，但存在格式警告
Prompt kept	提示词已保留
Prompt rewritten	提示词已改写
Prompts cleared	提示词已清空
Queue continuing without VRAM release	未释放显存，队列继续执行
Reasoning provider managed	思考过程由服务商管理
Reference media	参考素材
Reference removed	参考素材已移除
Reference slot is full	参考素材数量已满
Reference videos exceed 15 seconds in total. Prompt generation is still available; check H3 compatibility.	参考视频总时长超过 15 秒，仍可生成提示词，请检查 H3 兼容性。
Refinement failed	润色失败
Refinement failed. Open Writer for details.	润色失败，请打开提示词助手查看详情。
Refinement finished. Your prompt is ready.	润色完成，提示词已准备好。
Reorder failed	调整顺序失败
Restored the latest AI-generated prompt.	已恢复最近一次 AI 生成的提示词。
Rewrite completed	改写已完成
Runtime could not be inspected	无法检查运行环境
Runtime detected	已检测到运行环境
Runtime incompatible	运行环境不兼容
Runtime required	需要安装运行库
Sampling saved	采样参数已保存
Saved mode drafts were removed.	已清除各模式保存的草稿。
Saved server is offline	已保存的服务当前离线
Secure random values are unavailable in this browser context.	当前浏览器环境不支持安全随机数。
Select 2-15 seconds on the timeline to extract an audio reference.	请在时间轴上选择 2–15 秒以提取音频参考。
Select a ready prompt model in Settings.	请在设置中选择已就绪的提示词模型。
Sequence changed during generation. Your edits were kept.	生成期间分段内容已改变，你的修改已保留。
Sequence changed during preparation. Your edits were kept.	准备期间分段内容已改变，你的修改已保留。
Sequence connection ended before all requested chunks completed. Finished prompts were kept.	全部分段完成前连接已中断，已完成的提示词已保留。
Sequence generation finished.	分段生成已完成。
Sequence needs attention. Open Writer for details.	分段生成需要检查，请打开提示词助手查看详情。
Server managed	服务端管理
Setting not saved	设置未保存
Source preview	源素材预览
Standard generation	标准生成
Stop & unload requested	已请求停止并卸载
Switch to Reference mode	切换到参考生成模式
Switched to T2VA	已切换到文生视频模式
System Prompt reset	系统提示词已重置
System Prompt unavailable	系统提示词不可用
Tell the model what should change in the current prompt.	请描述当前提示词需要修改的部分。
Tested for H3	已进行 H3 测试
Text only	仅文本
Text only / unknown	仅文本 / 未知
Text-only Direct GGUF	纯文本直接加载 GGUF
The AI Lyrics change was discarded.	已放弃 AI 对歌词的修改。
The AI rewrite was discarded.	已放弃 AI 改写。
The Creative Brief and generated prompt were cleared. Media was kept.	已清空创作需求和生成的提示词，素材已保留。
The GGUF metadata or architecture is not supported.	不支持此 GGUF 的元数据或模型架构。
The Music Brief and generated caption were cleared. Lyrics and media were kept.	已清空音乐创作需求和生成的音乐描述，歌词与素材已保留。
The active request stopped.	当前请求已停止。
The browser could not play the prepared source.	浏览器无法播放处理后的素材。
The draft is not valid JSON.	草稿不是有效的 JSON 文件。
The generated H3 prompt is on your clipboard.	生成的 H3 提示词已复制到剪贴板。
The generated Music 3 caption is on your clipboard.	生成的 Music 3 音乐描述已复制到剪贴板。
The llama.cpp process was left running and unchanged.	llama.cpp 进程继续运行，未作修改。
The native runtime could not be inspected.	无法检查本地运行库。
The package preflight was unavailable. Generation will continue with the existing runtime behavior.	运行库预检查不可用，将按现有运行方式继续生成。
The previous Lyrics were kept.	原有歌词已保留。
The prompt model can't hear audio files. Describe how the audio references should be used in the Creative Brief.	提示词模型无法听取音频，请在创作需求中描述音频参考应如何使用。
The request will stop and release its model at the next safe point.	请求将在下一个安全时机停止并释放模型。
The rewrite was not applied because you edited the Lyrics.	由于你已编辑歌词，未应用此次改写。
The rewrite was not applied because you edited the prompt.	由于你已编辑提示词，未应用此次改写。
The selected Direct GGUF has no compatible vision projector.	所选直接加载 GGUF 模型没有匹配的视觉投影文件。
The service returned an unexpected response.	服务返回了异常响应。
The session credential was removed from backend memory.	会话凭据已从后端内存移除。
The standard loader for this media is unavailable.	此素材的标准加载节点不可用。
The target loader changed during transfer. Drop again.	传输期间目标加载节点已改变，请重新拖放。
The temporary session files were removed.	会话临时文件已移除。
Thinking detected	检测到思考支持
Thinking is controlled by the external llama.cpp server. Start it with --reasoning on --reasoning-effort low to enable, or --reasoning off to disable.	思考模式由外部 llama.cpp 服务控制。启动时使用 --reasoning on --reasoning-effort low 开启，或 --reasoning off 关闭。
Thinking needs 16K or larger Context.	思考模式需要至少 16K 上下文长度。
This Context tier is not available for the selected Direct model.	所选直接加载模型不支持此上下文档位。
This Direct GGUF is text-only. Add its matching mmproj to enable visual modes.	此 GGUF 模型当前仅支持文本，添加匹配的 mmproj 文件后可启用视觉模式。
This exact Ollama tag passed the focused H3 Generate and Refine smoke test.	此 Ollama 模型标签已通过 H3 生成与润色的专项基础验证。
This llama.cpp build may generate on CPU and can be much slower. Install a GPU-enabled wheel that matches ComfyUI's Python and runtime.	此 llama.cpp 版本可能使用 CPU 生成，速度会明显变慢。请安装与 ComfyUI 的 Python 和运行环境匹配的 GPU 版本。
This loader did not accept the file. Use a compatible media loader.	此加载节点未接受文件，请使用兼容的素材加载节点。
This provider model does not report thinking controls.	此服务商模型未声明支持思考参数控制。
This replaces the target draft and clears its current media. Files are not included; reattach the original references after loading.	此操作会替换目标草稿并清空其当前素材。草稿不含素材文件，载入后请重新添加原始参考素材。
Trim the video source to 2–15 seconds and Apply to use it as a reference.	将源视频截取为 2–15 秒并点击“应用”，即可用作参考素材。
Unapplied changes · saved preview unchanged	有未应用的修改 · 已保存预览不变
Unload Direct	卸载直接加载的模型
Unload Ollama	卸载 Ollama 模型
Unload failed	卸载失败
Unsupported draft type.	不支持此草稿类型。
Unsupported media source.	不支持此素材来源。
Upload failed	上传失败
Use Ollama on another computer	使用其他电脑上的 Ollama
Use Replace on the existing image.	请使用现有图片上的“替换”操作。
Use T2VA or Music3, or add the matching mmproj to enable visual modes.	请使用文生视频或 Music 3，或添加匹配的 mmproj 文件以启用视觉模式。
Using Ollama on this computer.	正在使用本机的 Ollama。
Using provider defaults.	正在使用服务商默认值。
VRAM is already free for Prompt Writer.	当前已有足够空闲显存供提示词助手使用。
VRAM release failed	显存释放失败
VRAM release is still completing	显存仍在释放中
Video sheet	视频抽帧图
Vision model required	需要视觉模型
Wait for the current request to finish	请等待当前请求完成
Workflow canvas unavailable	工作流画布不可用
Workflow changed during transfer. Drop again.	传输期间工作流已改变，请重新拖放。
Workflow is not editable.	当前工作流不可编辑。
Writer preparation was superseded by ComfyUI Queue.	ComfyUI 队列已接管，助手准备操作已停止。
Your current prompts were kept because the workspace changed.	由于工作区已改变，当前提示词已保留。
the Direct model	直接加载的模型
the Ollama model	Ollama 模型
analysis sheet	抽帧分析图
final prompt	最终提示词
first frame	首帧
last frame	尾帧
llama.cpp connected	llama.cpp 已连接
Strata connected	Strata 已连接
Thinking is controlled by Strata.	思考模式由 Strata 控制。
You can reconnect from Inference Settings.	可以在推理设置中重新连接。
no key	无密钥
provider defaults	服务商默认值
Provider default	服务商默认值
Not supported	不支持
text only or vision unknown	仅文本或视觉支持未知
vision ready	视觉功能已就绪
· Fits detected VRAM	· 符合检测到的显存档位
· LM Studio detected	· 已检测到 LM Studio
· Thinking fallback	· 已回退思考模式
· endpoint unverified	· 接口未经验证
and	和
`.trim().split("\n").map(line => line.split("\t")));

export function chineseText(text) {
  const leading = text.match(/^\s*/)[0], trailing = text.match(/\s*$/)[0];
  let value = text.trim();
  if (!value) return text;
  if (Object.hasOwn(messages, value)) return leading + messages[value] + trailing;
  // Preserve numbers, reference labels, file names and model identifiers.
  value = value.replace(/^(\d[\d,.]*) (?:characters|chars)(?: · ([\d,.]+) words)?/, (_, chars, words) => `${chars} 字符${words ? ` · ${words} 词` : ""}`)
    .replace(/^(\d+(?:\.\d+)?) seconds$/, "$1 秒")
    .replace(/^(\d+(?:\.\d+)?)s$/, "$1 秒")
    .replace(/^Interface size (\d+%)$/, "界面大小 $1")
    .replace(/^Connect (Gemini|OpenAI|OpenRouter|Custom)$/, (_, name) => `连接 ${name === "Custom" ? "自定义服务" : name}`)
    .replace(/^(\d+) GB VRAM$/, "$1 GB 显存")
    .replace(/^(\d+) models? reported\.$/, "检测到 $1 个模型。")
    .replace(/^(\d+) chunks? · ([\d.]+)s$/, "$1 段 · $2 秒")
    .replace(/^(\d+) · ([\d.]+)–([\d.]+)s$/, "$1 · $2–$3 秒")
    .replace(/^Chunk (\d+)$/, "第 $1 段")
    .replace(/^Chunk (\d+) (prompt|direction)$/, (_, index, field) => `第 ${index} 段${field === "prompt" ? "提示词" : "补充要求"}`)
    .replace(/^Refine chunk (\d+)$/, "润色第 $1 段")
    .replace(/^(\d+) on canvas(?: · (\d+) audio skipped)?$/, (_, count, audio) => `${count} 个画布素材${audio ? ` · 已跳过 ${audio} 段音频` : ""}`)
    .replace(/^Copy (.+) command$/, "复制 $1 命令")
    .replace(/^Copy (ollama .+)$/, "复制 $1")
    .replace(/^Compose a new Picture from (\d+) media sources?$/, "使用 $1 个素材创建拼图参考图")
    .replace(/^(Remove|Replace) (.+)$/, (_, action, name) => `${action === "Remove" ? "移除" : "替换"} ${name}`)
    .replace(/^Add (first|last) frame$/, (_, role) => `添加${role === "first" ? "首" : "尾"}帧`)
    .replace(/^Add reference$/, "添加参考素材");
  const dots = value.match(/^(.*?)(\.{1,3}|…)$/);
  if (dots && Object.hasOwn(messages, dots[1])) value = messages[dots[1]] + dots[2];
  return leading + value + trailing;
}

const protectedText = 'textarea, input, pre, code, svg, script, style, [contenteditable], .h3ps-editor-highlight, [data-reference-peek], .h3ps-asset-copy small, .h3ps-float-assets small, [data-ed-title], #h3ps-ed-title';
const attributes = ["title", "aria-label", "placeholder", "alt", "aria-valuetext"];

export function localizeChinese(root) {
  const view = root.ownerDocument.defaultView;
  root.lang = "zh-CN";
  function translate(node) {
    if (node.nodeType === 3) {
      if (node.parentElement?.closest(protectedText)) return;
      // Active model names are user data; translate only the built-in placeholders.
      if (node.parentElement?.closest('[data-active-model-name]') && !/^\s*(Scanning models…|No compatible prompt model)\s*$/.test(node.data)) return;
      const next = chineseText(node.data);
      if (next !== node.data) {
        const option = node.parentElement?.closest("option");
        if (option && !option.hasAttribute("value")) option.value = option.value;
        node.data = next;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    for (const name of attributes) {
      if (!node.hasAttribute(name)) continue;
      const before = node.getAttribute(name), after = chineseText(before);
      if (after !== before) node.setAttribute(name, after);
    }
    if (!node.matches(protectedText)) for (const child of node.childNodes) translate(child);
  }
  translate(root);
  const observer = new view.MutationObserver(records => {
    for (const record of records) {
      if (record.type === "childList") for (const node of record.addedNodes) translate(node);
      else translate(record.target);
    }
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attributes });
  return observer;
}
