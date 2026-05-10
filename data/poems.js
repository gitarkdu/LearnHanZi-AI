'use strict';

/**
 * 小学必背古诗词数据模块
 * 版本：人教版部编版 2025 (小学必背古诗词)
 * 共 126 篇古诗词，12 个年级分册
 */

// 年级映射
const GRADE_MAP = {
  'G1上': '一年级上册',
  'G1下': '一年级下册',
  'G2上': '二年级上册',
  'G2下': '二年级下册',
  'G3上': '三年级上册',
  'G3下': '三年级下册',
  'G4上': '四年级上册',
  'G4下': '四年级下册',
  'G5上': '五年级上册',
  'G5下': '五年级下册',
  'G6上': '六年级上册',
  'G6下': '六年级下册'
};

// 古诗词数据（按年级分册）
const poemData = {
  'G1上': [
    { id: 'g1s_p01', title: '咏鹅', author: '骆宾王', dynasty: '唐', content: '鹅，鹅，鹅，\n曲项向天歌。\n白毛浮绿水，\n红掌拨清波。' },
    { id: 'g1s_p02', title: '江南', author: '汉乐府', dynasty: '汉', content: '江南可采莲，\n莲叶何田田。\n鱼戏莲叶间。\n鱼戏莲叶东，\n鱼戏莲叶西，\n鱼戏莲叶南，\n鱼戏莲叶北。' },
    { id: 'g1s_p03', title: '画', author: '王维', dynasty: '唐', content: '远看山有色，\n近听水无声。\n春去花还在，\n人来鸟不惊。' },
    { id: 'g1s_p04', title: '悯农·其二', author: '李绅', dynasty: '唐', content: '锄禾日当午，\n汗滴禾下土。\n谁知盘中餐，\n粒粒皆辛苦。' },
    { id: 'g1s_p05', title: '古朗月行（节选）', author: '李白', dynasty: '唐', content: '小时不识月，\n呼作白玉盘。\n又疑瑶台镜，\n飞在青云端。' },
    { id: 'g1s_p06', title: '风', author: '李峤', dynasty: '唐', content: '解落三秋叶，\n能开二月花。\n过江千尺浪，\n入竹万竿斜。' }
  ],
  'G1下': [
    { id: 'g1x_p01', title: '春晓', author: '孟浩然', dynasty: '唐', content: '春眠不觉晓，\n处处闻啼鸟。\n夜来风雨声，\n花落知多少。' },
    { id: 'g1x_p02', title: '赠汪伦', author: '李白', dynasty: '唐', content: '李白乘舟将欲行，\n忽闻岸上踏歌声。\n桃花潭水深千尺，\n不及汪伦送我情。' },
    { id: 'g1x_p03', title: '静夜思', author: '李白', dynasty: '唐', content: '床前明月光，\n疑是地上霜。\n举头望明月，\n低头思故乡。' },
    { id: 'g1x_p04', title: '寻隐者不遇', author: '贾岛', dynasty: '唐', content: '松下问童子，\n言师采药去。\n只在此山中，\n云深不知处。' },
    { id: 'g1x_p05', title: '人之初（节选）', author: '王应麟', dynasty: '宋', content: '人之初，性本善。\n性相近，习相远。\n苟不教，性乃迁。\n教之道，贵以专。', type: '蒙学' },
    { id: 'g1x_p06', title: '池上', author: '白居易', dynasty: '唐', content: '小娃撑小艇，\n偷采白莲回。\n不解藏踪迹，\n浮萍一道开。' },
    { id: 'g1x_p07', title: '小池', author: '杨万里', dynasty: '宋', content: '泉眼无声惜细流，\n树阴照水爱晴柔。\n小荷才露尖尖角，\n早有蜻蜓立上头。' },
    { id: 'g1x_p08', title: '画鸡', author: '唐伯虎', dynasty: '明', content: '头上红冠不用裁，\n满身雪白走将来。\n平生不敢轻言语，\n一叫千门万户开。' }
  ],
  'G2上': [
    { id: 'g2s_p01', title: '梅花', author: '王安石', dynasty: '宋', content: '墙角数枝梅，\n凌寒独自开。\n遥知不是雪，\n为有暗香来。' },
    { id: 'g2s_p02', title: '小儿垂钓', author: '胡令能', dynasty: '唐', content: '蓬头稚子学垂纶，\n侧坐莓苔草映身。\n路人借问遥招手，\n怕得鱼惊不应人。' },
    { id: 'g2s_p03', title: '登鹳雀楼', author: '王之涣', dynasty: '唐', content: '白日依山尽，\n黄河入海流。\n欲穷千里目，\n更上一层楼。' },
    { id: 'g2s_p04', title: '望庐山瀑布', author: '李白', dynasty: '唐', content: '日照香炉生紫烟，\n遥看瀑布挂前川。\n飞流直下三千尺，\n疑是银河落九天。' },
    { id: 'g2s_p05', title: '江雪', author: '柳宗元', dynasty: '唐', content: '千山鸟飞绝，\n万径人踪灭。\n孤舟蓑笠翁，\n独钓寒江雪。' },
    { id: 'g2s_p06', title: '夜宿山寺', author: '李白', dynasty: '唐', content: '危楼高百尺，\n手可摘星辰。\n不敢高声语，\n恐惊天上人。' },
    { id: 'g2s_p07', title: '敕勒歌', author: '佚名', dynasty: '南北朝', content: '敕勒川，阴山下。\n天似穹庐，笼盖四野。\n天苍苍，野茫茫，\n风吹草低见牛羊。' }
  ],
  'G2下': [
    { id: 'g2x_p01', title: '村居', author: '高鼎', dynasty: '清', content: '草长莺飞二月天，\n拂堤杨柳醉春烟。\n儿童散学归来早，\n忙趁东风放纸鸢。' },
    { id: 'g2x_p02', title: '咏柳', author: '贺知章', dynasty: '唐', content: '碧玉妆成一树高，\n万条垂下绿丝绦。\n不知细叶谁裁出，\n二月春风似剪刀。' },
    { id: 'g2x_p03', title: '赋得古原草送别', author: '白居易', dynasty: '唐', content: '离离原上草，\n一岁一枯荣。\n野火烧不尽，\n春风吹又生。' },
    { id: 'g2x_p04', title: '弟子规（节选）', author: '李毓秀', dynasty: '清', content: '弟子规，圣人训。\n首孝悌，次谨信。\n泛爱众，而亲仁。\n有余力，则学文。', type: '蒙学' },
    { id: 'g2x_p05', title: '晓出净慈寺送林子方', author: '杨万里', dynasty: '宋', content: '毕竟西湖六月中，\n风光不与四时同。\n接天莲叶无穷碧，\n映日荷花别样红。' },
    { id: 'g2x_p06', title: '绝句', author: '杜甫', dynasty: '唐', content: '两个黄鹂鸣翠柳，\n一行白鹭上青天。\n窗含西岭千秋雪，\n门泊东吴万里船。' },
    { id: 'g2x_p07', title: '悯农·其一', author: '李绅', dynasty: '唐', content: '春种一粒粟，\n秋收万颗子。\n四海无闲田，\n农夫犹饿死。' },
    { id: 'g2x_p08', title: '舟夜书所见', author: '查慎行', dynasty: '清', content: '月黑见渔灯，\n孤光一点萤。\n微微风簇浪，\n散作满河星。' }
  ],
  'G3上': [
    { id: 'g3s_p01', title: '所见', author: '袁枚', dynasty: '清', content: '牧童骑黄牛，\n歌声振林樾。\n意欲捕鸣蝉，\n忽然闭口立。' },
    { id: 'g3s_p02', title: '山行', author: '杜牧', dynasty: '唐', content: '远上寒山石径斜，\n白云生处有人家。\n停车坐爱枫林晚，\n霜叶红于二月花。' },
    { id: 'g3s_p03', title: '赠刘景文', author: '苏轼', dynasty: '宋', content: '荷尽已无擎雨盖，\n菊残犹有傲霜枝。\n一年好景君须记，\n最是橙黄橘绿时。' },
    { id: 'g3s_p04', title: '夜书所见', author: '叶绍翁', dynasty: '宋', content: '萧萧梧叶送寒声，\n江上秋风动客情。\n知有儿童挑促织，\n夜深篱落一灯明。' },
    { id: 'g3s_p05', title: '望天门山', author: '李白', dynasty: '唐', content: '天门中断楚江开，\n碧水东流至此回。\n两岸青山相对出，\n孤帆一片日边来。' },
    { id: 'g3s_p06', title: '饮湖上初晴后雨', author: '苏轼', dynasty: '宋', content: '水光潋滟晴方好，\n山色空蒙雨亦奇。\n欲把西湖比西子，\n淡妆浓抹总相宜。' },
    { id: 'g3s_p07', title: '望洞庭', author: '刘禹锡', dynasty: '唐', content: '湖光秋月两相和，\n潭面无风镜未磨。\n遥望洞庭山水翠，\n白银盘里一青螺。' },
    { id: 'g3s_p08', title: '早发白帝城', author: '李白', dynasty: '唐', content: '朝辞白帝彩云间，\n千里江陵一日还。\n两岸猿声啼不住，\n轻舟已过万重山。' },
    { id: 'g3s_p09', title: '采莲曲', author: '王昌龄', dynasty: '唐', content: '荷叶罗裙一色裁，\n芙蓉向脸两边开。\n乱入池中看不见，\n闻歌始觉有人来。' },
    { id: 'g3s_p10', title: '司马光', author: '佚名', dynasty: '宋', content: '群儿戏于庭，一儿登瓮，\n足跌没水中。众皆弃去，\n光持石击瓮破之，\n水迸，儿得活。', type: '文言文' }
  ],
  'G3下': [
    { id: 'g3x_p01', title: '绝句·迟日江山丽', author: '杜甫', dynasty: '唐', content: '迟日江山丽，\n春风花草香。\n泥融飞燕子，\n沙暖睡鸳鸯。' },
    { id: 'g3x_p02', title: '惠崇春江晚景', author: '苏轼', dynasty: '宋', content: '竹外桃花三两枝，\n春江水暖鸭先知。\n蒌蒿满地芦芽短，\n正是河豚欲上时。' },
    { id: 'g3x_p03', title: '三衢道中', author: '曾几', dynasty: '宋', content: '梅子黄时日日晴，\n小溪泛尽却山行。\n绿阴不减来时路，\n添得黄鹂四五声。' },
    { id: 'g3x_p04', title: '忆江南', author: '白居易', dynasty: '唐', content: '江南好，风景旧曾谙。\n日出江花红胜火，\n春来江水绿如蓝。\n能不忆江南？' },
    { id: 'g3x_p05', title: '守株待兔', author: '佚名', dynasty: '战国', content: '宋人有耕者。田中有株。\n兔走触株，折颈而死。\n因释其耒而守株，\n冀复得兔。\n兔不可复得，而身为宋国笑。', type: '文言文' },
    { id: 'g3x_p06', title: '元日', author: '王安石', dynasty: '宋', content: '爆竹声中一岁除，\n春风送暖入屠苏。\n千门万户曈曈日，\n总把新桃换旧符。' },
    { id: 'g3x_p07', title: '清明', author: '杜牧', dynasty: '唐', content: '清明时节雨纷纷，\n路上行人欲断魂。\n借问酒家何处有，\n牧童遥指杏花村。' },
    { id: 'g3x_p08', title: '九月九日忆山东兄弟', author: '王维', dynasty: '唐', content: '独在异乡为异客，\n每逢佳节倍思亲。\n遥知兄弟登高处，\n遍插茱萸少一人。' },
    { id: 'g3x_p09', title: '滁州西涧', author: '韦应物', dynasty: '唐', content: '独怜幽草涧边生，\n上有黄鹂深树鸣。\n春潮带雨晚来急，\n野渡无人舟自横。' },
    { id: 'g3x_p10', title: '大林寺桃花', author: '白居易', dynasty: '唐', content: '人间四月芳菲尽，\n山寺桃花始盛开。\n长恨春归无觅处，\n不知转入此中来。' }
  ],
  'G4上': [
    { id: 'g4s_p01', title: '鹿柴', author: '王维', dynasty: '唐', content: '空山不见人，\n但闻人语响。\n返景入深林，\n复照青苔上。' },
    { id: 'g4s_p02', title: '暮江吟', author: '白居易', dynasty: '唐', content: '一道残阳铺水中，\n半江瑟瑟半江红。\n可怜九月初三夜，\n露似真珠月似弓。' },
    { id: 'g4s_p03', title: '题西林壁', author: '苏轼', dynasty: '宋', content: '横看成岭侧成峰，\n远近高低各不同。\n不识庐山真面目，\n只缘身在此山中。' },
    { id: 'g4s_p04', title: '雪梅', author: '卢梅坡', dynasty: '宋', content: '梅雪争春未肯降，\n骚人阁笔费评章。\n梅须逊雪三分白，\n雪却输梅一段香。' },
    { id: 'g4s_p05', title: '精卫填海', author: '佚名', dynasty: '先秦', content: '炎帝之少女，名曰女娃。\n女娃游于东海，溺而不返，\n故为精卫，常衔西山之木石，\n以堙于东海。', type: '文言文' },
    { id: 'g4s_p06', title: '嫦娥', author: '李商隐', dynasty: '唐', content: '云母屏风烛影深，\n长河渐落晓星沉。\n嫦娥应悔偷灵药，\n碧海青天夜夜心。' },
    { id: 'g4s_p07', title: '出塞', author: '王昌龄', dynasty: '唐', content: '秦时明月汉时关，\n万里长征人未还。\n但使龙城飞将在，\n不教胡马度阴山。' },
    { id: 'g4s_p08', title: '凉州词', author: '王翰', dynasty: '唐', content: '葡萄美酒夜光杯，\n欲饮琵琶马上催。\n醉卧沙场君莫笑，\n古来征战几人回？' },
    { id: 'g4s_p09', title: '夏日绝句', author: '李清照', dynasty: '宋', content: '生当作人杰，\n死亦为鬼雄。\n至今思项羽，\n不肯过江东。' },
    { id: 'g4s_p10', title: '别董大', author: '高适', dynasty: '唐', content: '千里黄云白日曛，\n北风吹雁雪纷纷。\n莫愁前路无知己，\n天下谁人不识君。' },
    { id: 'g4s_p11', title: '王戎不取道旁李', author: '刘义庆', dynasty: '南北朝', content: '王戎七岁，尝与诸小儿游。\n看道边李树多子折枝，\n诸儿竞走取之，唯戎不动。\n人问之，答曰：“树在道边而多子，\n此必苦李。”\n取之，信然。', type: '文言文' }
  ],
  'G4下': [
    { id: 'g4x_p01', title: '宿新市徐公店', author: '杨万里', dynasty: '宋', content: '篱落疏疏一径深，\n树头新绿未成阴。\n儿童急走追黄蝶，\n飞入菜花无处寻。' },
    { id: 'g4x_p02', title: '四时田园杂兴·其二十五', author: '范成大', dynasty: '宋', content: '梅子金黄杏子肥，\n麦花雪白菜花稀。\n日长篱落无人过，\n惟有蜻蜓蛱蝶飞。' },
    { id: 'g4x_p03', title: '清平乐·村居', author: '辛弃疾', dynasty: '宋', content: '茅檐低小，溪上青青草。\n醉里吴音相媚好，白发谁家翁媪？\n大儿锄豆溪东，中儿正织鸡笼。\n最喜小儿亡赖，溪头卧剥莲蓬。' },
    { id: 'g4x_p04', title: '卜算子·咏梅', author: '毛泽东', dynasty: '现代', content: '风雨送春归，飞雪迎春到。\n已是悬崖百丈冰，犹有花枝俏。\n俏也不争春，只把春来报。\n待到山花烂漫时，她在丛中笑。' },
    { id: 'g4x_p05', title: '蜂', author: '罗隐', dynasty: '唐', content: '不论平地与山尖，\n无限风光尽被占。\n采得百花成蜜后，\n为谁辛苦为谁甜？' },
    { id: 'g4x_p06', title: '独坐敬亭山', author: '李白', dynasty: '唐', content: '众鸟高飞尽，\n孤云独去闲。\n相看两不厌，\n只有敬亭山。' },
    { id: 'g4x_p07', title: '芙蓉楼送辛渐', author: '王昌龄', dynasty: '唐', content: '寒雨连江夜入吴，\n平明送客楚山孤。\n洛阳亲友如相问，\n一片冰心在玉壶。' },
    { id: 'g4x_p08', title: '塞下曲', author: '卢纶', dynasty: '唐', content: '月黑雁飞高，\n单于夜遁逃。\n欲将轻骑逐，\n大雪满弓刀。' },
    { id: 'g4x_p09', title: '墨梅', author: '王冕', dynasty: '元', content: '我家洗砚池头树，\n朵朵花开淡墨痕。\n不要人夸好颜色，\n只留清气满乾坤。' },
    { id: 'g4x_p10', title: '囊萤夜读', author: '佚名', dynasty: '唐', content: '胤恭勤不倦，博学多通。\n家贫不常得油，\n夏月则练囊盛数十萤火\n以照书，以夜继日焉。', type: '文言文' },
    { id: 'g4x_p11', title: '铁杵成针', author: '佚名', dynasty: '明', content: '磨针溪，在象耳山下。\n世传李太白读书山中，\n未成，弃去。\n过是溪，逢老媪方磨铁杵。\n问之，曰：“欲作针。”\n太白感其意，还卒业。', type: '文言文' }
  ],
  'G5上': [
    { id: 'g5s_p01', title: '乞巧', author: '林杰', dynasty: '唐', content: '七夕今宵看碧霄，\n牵牛织女渡河桥。\n家家乞巧望秋月，\n穿尽红丝几万条。' },
    { id: 'g5s_p02', title: '示儿', author: '陆游', dynasty: '宋', content: '死去元知万事空，\n但悲不见九州同。\n王师北定中原日，\n家祭无忘告乃翁。' },
    { id: 'g5s_p03', title: '题临安邸', author: '林升', dynasty: '宋', content: '山外青山楼外楼，\n西湖歌舞几时休？\n暖风熏得游人醉，\n直把杭州作汴州。' },
    { id: 'g5s_p04', title: '己亥杂诗', author: '龚自珍', dynasty: '清', content: '九州生气恃风雷，\n万马齐喑究可哀。\n我劝天公重抖擞，\n不拘一格降人才。' },
    { id: 'g5s_p05', title: '少年中国说（节选）', author: '梁启超', dynasty: '清', content: '故今日之责任，不在他人，\n而全在我少年。\n少年智则国智，\n少年富则国富，\n少年强则国强，\n少年独立则国独立，\n少年自由则国自由，\n少年进步则国进步。', type: '文言文' },
    { id: 'g5s_p06', title: '山居秋暝', author: '王维', dynasty: '唐', content: '空山新雨后，天气晚来秋。\n明月松间照，清泉石上流。\n竹喧归浣女，莲动下渔舟。\n随意春芳歇，王孙自可留。' },
    { id: 'g5s_p07', title: '枫桥夜泊', author: '张继', dynasty: '唐', content: '月落乌啼霜满天，\n江枫渔火对愁眠。\n姑苏城外寒山寺，\n夜半钟声到客船。' },
    { id: 'g5s_p08', title: '长相思·山一程', author: '纳兰性德', dynasty: '清', content: '山一程，水一程，\n身向榆关那畔行，\n夜深千帐灯。\n风一更，雪一更，\n聒碎乡心梦不成，\n故园无此声。' },
    { id: 'g5s_p09', title: '渔歌子', author: '张志和', dynasty: '唐', content: '西塞山前白鹭飞，\n桃花流水鳜鱼肥。\n青箬笠，绿蓑衣，\n斜风细雨不须归。' },
    { id: 'g5s_p10', title: '古人谈读书', author: '佚名', dynasty: '先秦', content: '敏而好学，不耻下问。\n知之为知之，不知为不知，\n是知也。\n默而识之，学而不厌，\n诲人不倦。', type: '文言文' },
    { id: 'g5s_p11', title: '观书有感·其一', author: '朱熹', dynasty: '宋', content: '半亩方塘一鉴开，\n天光云影共徘徊。\n问渠那得清如许？\n为有源头活水来。' },
    { id: 'g5s_p12', title: '观书有感·其二', author: '朱熹', dynasty: '宋', content: '昨夜江边春水生，\n蒙冲巨舰一毛轻。\n向来枉费推移力，\n此日中流自在行。' }
  ],
  'G5下': [
    { id: 'g5x_p01', title: '四时田园杂兴·其三十一', author: '范成大', dynasty: '宋', content: '昼出耘田夜绩麻，\n村庄儿女各当家。\n童孙未解供耕织，\n也傍桑阴学种瓜。' },
    { id: 'g5x_p02', title: '稚子弄冰', author: '杨万里', dynasty: '宋', content: '稚子金盆脱晓冰，\n彩丝穿取当银铮。\n敲成玉磬穿林响，\n忽作玻璃碎地声。' },
    { id: 'g5x_p03', title: '村晚', author: '雷震', dynasty: '宋', content: '草满池塘水满陂，\n山衔落日浸寒漪。\n牧童归去横牛背，\n短笛无腔信口吹。' },
    { id: 'g5x_p04', title: '鸟鸣涧', author: '王维', dynasty: '唐', content: '人闲桂花落，\n夜静春山空。\n月出惊山鸟，\n时鸣春涧中。' },
    { id: 'g5x_p05', title: '从军行', author: '王昌龄', dynasty: '唐', content: '青海长云暗雪山，\n孤城遥望玉门关。\n黄沙百战穿金甲，\n不破楼兰终不还。' },
    { id: 'g5x_p06', title: '送元二使安西', author: '王维', dynasty: '唐', content: '渭城朝雨浥轻尘，\n客舍青青柳色新。\n劝君更尽一杯酒，\n西出阳关无故人。' },
    { id: 'g5x_p07', title: '秋夜将晓出篱门迎凉有感', author: '陆游', dynasty: '宋', content: '三万里河东入海，\n五千仞岳上摩天。\n遗民泪尽胡尘里，\n南望王师又一年。' },
    { id: 'g5x_p08', title: '凉州词', author: '王之涣', dynasty: '唐', content: '黄河远上白云间，\n一片孤城万仞山。\n羌笛何须怨杨柳，\n春风不度玉门关。' },
    { id: 'g5x_p09', title: '黄鹤楼送孟浩然之广陵', author: '李白', dynasty: '唐', content: '故人西辞黄鹤楼，\n烟花三月下扬州。\n孤帆远影碧空尽，\n唯见长江天际流。' },
    { id: 'g5x_p10', title: '自相矛盾', author: '韩非', dynasty: '战国', content: '楚人有鬻盾与矛者，\n誉之曰：“吾盾之坚，物莫能陷也。”\n又誉其矛曰：“吾矛之利，\n于物无不陷也。”\n或曰：“以子之矛陷子之盾，\n何如？”\n其人弗能应也。', type: '文言文' },
    { id: 'g5x_p11', title: '乡村四月', author: '翁卷', dynasty: '宋', content: '绿遍山原白满川，\n子规声里雨如烟。\n乡村四月闲人少，\n才了蚕桑又插田。' },
    { id: 'g5x_p12', title: '杨氏之子', author: '刘义庆', dynasty: '南北朝', content: '梁国杨氏子九岁，\n甚聪惠。\n孔君平诣其父，\n父不在，乃呼儿出。\n为设果，果有杨梅。\n孔指以示儿曰：\n“此是君家果。”\n儿应声答曰：\n“未闻孔雀是夫子家禽。”', type: '文言文' }
  ],
  'G6上': [
    { id: 'g6s_p01', title: '宿建德江', author: '孟浩然', dynasty: '唐', content: '移舟泊烟渚，\n日暮客愁新。\n野旷天低树，\n江清月近人。' },
    { id: 'g6s_p02', title: '六月二十七日望湖楼醉书', author: '苏轼', dynasty: '宋', content: '黑云翻墨未遮山，\n白雨跳珠乱入船。\n卷地风来忽吹散，\n望湖楼下水如天。' },
    { id: 'g6s_p03', title: '西江月·夜行黄沙道中', author: '辛弃疾', dynasty: '宋', content: '明月别枝惊鹊，清风半夜鸣蝉。\n稻花香里说丰年，听取蛙声一片。\n七八个星天外，两三点雨山前。\n旧时茅店社林边，路转溪桥忽见。' },
    { id: 'g6s_p04', title: '过故人庄', author: '孟浩然', dynasty: '唐', content: '故人具鸡黍，邀我至田家。\n绿树村边合，青山郭外斜。\n开轩面场圃，把酒话桑麻。\n待到重阳日，还来就菊花。' },
    { id: 'g6s_p05', title: '七律·长征', author: '毛泽东', dynasty: '现代', content: '红军不怕远征难，万水千山只等闲。\n五岭逶迤腾细浪，乌蒙磅礴走泥丸。\n金沙水拍云崖暖，大渡桥横铁索寒。\n更喜岷山千里雪，三军过后尽开颜。' },
    { id: 'g6s_p06', title: '春日', author: '朱熹', dynasty: '宋', content: '胜日寻芳泗水滨，\n无边光景一时新。\n等闲识得东风面，\n万紫千红总是春。' },
    { id: 'g6s_p07', title: '回乡偶书', author: '贺知章', dynasty: '唐', content: '少小离家老大回，\n乡音无改鬓毛衰。\n儿童相见不相识，\n笑问客从何处来。' },
    { id: 'g6s_p08', title: '浪淘沙·九曲黄河万里沙', author: '刘禹锡', dynasty: '唐', content: '九曲黄河万里沙，\n浪淘风簸自天涯。\n如今直上银河去，\n同到牵牛织女家。' },
    { id: 'g6s_p09', title: '江南春', author: '杜牧', dynasty: '唐', content: '千里莺啼绿映红，\n水村山郭酒旗风。\n南朝四百八十寺，\n多少楼台烟雨中。' },
    { id: 'g6s_p10', title: '书湖阴先生壁', author: '王安石', dynasty: '宋', content: '茅檐长扫净无苔，\n花木成畦手自栽。\n一水护田将绿绕，\n两山排闼送青来。' },
    { id: 'g6s_p11', title: '伯牙鼓琴', author: '佚名', dynasty: '先秦', content: '伯牙鼓琴，锺子期听之。\n方鼓琴而志在太山，\n锺子期曰：“善哉乎鼓琴，巍巍乎若太山。”\n少选之间而志在流水，\n锺子期又曰：“善哉乎鼓琴，汤汤乎若流水。”\n锺子期死，伯牙破琴绝弦，\n终身不复鼓琴，以为世无足复为鼓琴者。', type: '文言文' },
    { id: 'g6s_p12', title: '书戴嵩画牛', author: '苏轼', dynasty: '宋', content: '蜀中有杜处士，好书画，\n所宝以百数。\n有戴嵩牛一轴，\n尤所爱，锦囊玉轴，\n常以自随。\n一日曝书画，有一牧童见之，\n拊掌大笑曰：“此画斗牛也。\n牛斗，力在角，\n尾搐入两股间，\n今乃掉尾而斗，谬矣。”\n处士笑而然之。', type: '文言文' }
  ],
  'G6下': [
    { id: 'g6x_p01', title: '寒食', author: '韩翃', dynasty: '唐', content: '春城无处不飞花，\n寒食东风御柳斜。\n日暮汉宫传蜡烛，\n轻烟散入五侯家。' },
    { id: 'g6x_p02', title: '迢迢牵牛星', author: '佚名', dynasty: '汉', content: '迢迢牵牛星，皎皎河汉女。\n纤纤擢素手，札札弄机杼。\n终日不成章，泣涕零如雨。\n河汉清且浅，相去复几许。\n盈盈一水间，脉脉不得语。' },
    { id: 'g6x_p03', title: '十五夜望月', author: '王建', dynasty: '唐', content: '中庭地白树栖鸦，\n冷露无声湿桂花。\n今夜月明人尽望，\n不知秋思落谁家。' },
    { id: 'g6x_p04', title: '长歌行', author: '汉乐府', dynasty: '汉', content: '青青园中葵，朝露待日晞。\n阳春布德泽，万物生光辉。\n常恐秋节至，焜黄华叶衰。\n百川东到海，何时复西归？\n少壮不努力，老大徒伤悲！' },
    { id: 'g6x_p05', title: '马诗', author: '李贺', dynasty: '唐', content: '大漠沙如雪，\n燕山月似钩。\n何当金络脑，\n快走踏清秋。' },
    { id: 'g6x_p06', title: '石灰吟', author: '于谦', dynasty: '明', content: '千锤万凿出深山，\n烈火焚烧若等闲。\n粉骨碎身浑不怕，\n要留清白在人间。' },
    { id: 'g6x_p07', title: '竹石', author: '郑板桥', dynasty: '清', content: '咬定青山不放松，\n立根原在破岩中。\n千磨万击还坚劲，\n任尔东西南北风。' },
    { id: 'g6x_p08', title: '学弈', author: '佚名', dynasty: '先秦', content: '弈秋，通国之善弈者也。\n使弈秋诲二人弈，\n其一人专心致志，\n惟弈秋之为听；\n一人虽听之，\n一心以为有鸿鹄将至，\n思援弓缴而射之。\n虽与之俱学，\n弗若之矣。\n为是其智弗若与？\n曰：非然也。', type: '文言文' },
    { id: 'g6x_p09', title: '两小儿辩日', author: '列子', dynasty: '先秦', content: '孔子东游，见两小儿辩斗，\n问其故。\n一儿曰：“我以日始出时去人近，\n而日中时远也。”\n一儿曰：“我以日初出远，\n而日中时近也。”\n一儿曰：“日初出大如车盖，\n及日中则如盘盂，\n此不为远者小而近者大乎？”\n一儿曰：“日初出沧沧凉凉，\n及其日中如探汤，\n此不为近者热而远者凉乎？”\n孔子不能决也。\n两小儿笑曰：“孰为汝多知乎？”', type: '文言文' },
    { id: 'g6x_p10', title: '采薇（节选）', author: '佚名', dynasty: '先秦', content: '昔我往矣，杨柳依依。\n今我来思，雨雪霏霏。\n行道迟迟，载渴载饥。\n我心伤悲，莫知我哀！' },
    { id: 'g6x_p11', title: '春夜喜雨', author: '杜甫', dynasty: '唐', content: '好雨知时节，当春乃发生。\n随风潜入夜，润物细无声。\n野径云俱黑，江船火独明。\n晓看红湿处，花重锦官城。' },
    { id: 'g6x_p12', title: '闻官军收河南河北', author: '杜甫', dynasty: '唐', content: '剑外忽传收蓟北，初闻涕泪满衣裳。\n却看妻子愁何在，漫卷诗书喜欲狂。\n白日放歌须纵酒，青春作伴好还乡。\n即从巴峡穿巫峡，便下襄阳向洛阳。' },
    { id: 'g6x_p13', title: '早春呈水部张十八员外', author: '韩愈', dynasty: '唐', content: '天街小雨润如酥，\n草色遥看近却无。\n最是一年春好处，\n绝胜烟柳满皇都。' },
    { id: 'g6x_p14', title: '江上渔者', author: '范仲淹', dynasty: '宋', content: '江上往来人，\n但爱鲈鱼美。\n君看一叶舟，\n出没风波里。' },
    { id: 'g6x_p15', title: '泊船瓜洲', author: '王安石', dynasty: '宋', content: '京口瓜洲一水间，\n钟山只隔数重山。\n春风又绿江南岸，\n明月何时照我还？' },
    { id: 'g6x_p16', title: '游园不值', author: '叶绍翁', dynasty: '宋', content: '应怜屐齿印苍苔，\n小扣柴扉久不开。\n春色满园关不住，\n一枝红杏出墙来。' },
    { id: 'g6x_p17', title: '卜算子·送鲍浩然之浙东', author: '王观', dynasty: '宋', content: '水是眼波横，山是眉峰聚。\n欲问行人去那边？眉眼盈盈处。\n才始送春归，又送君归去。\n若到江南赶上春，千万和春住。' },
    { id: 'g6x_p18', title: '浣溪沙·游蕲水清泉寺', author: '苏轼', dynasty: '宋', content: '山下兰芽短浸溪，\n松间沙路净无泥，\n潇潇暮雨子规啼。\n谁道人生无再少？\n门前流水尚能西！\n休将白发唱黄鸡。' },
    { id: 'g6x_p19', title: '清平乐·春归何处', author: '黄庭坚', dynasty: '宋', content: '春归何处？寂寞无行路。\n若有人知春去处，唤取归来同住。\n春无踪迹谁知？除非问取黄鹂。\n百啭无人能解，因风飞过蔷薇。' }
  ]
};

// 构建 id -> poem 索引
const _poemById = {};
const _poemByTitle = {};
for (const grade of Object.keys(poemData)) {
  for (const poem of poemData[grade]) {
    _poemById[poem.id] = poem;
    _poemByTitle[poem.title] = poem;
  }
}

/**
 * 获取年级列表
 * @returns {Array<{grade: string, label: string, count: number}>}
 */
function getGradeList() {
  return Object.keys(GRADE_MAP).map(function(grade) {
    return {
      grade: grade,
      label: GRADE_MAP[grade],
      count: (poemData[grade] || []).length
    };
  });
}

/**
 * 获取指定年级的诗列表
 * @param {string} grade - 年级代码，如 "G1上"
 * @returns {Array<{id: string, title: string, author: string, dynasty: string, content: string, type?: string}>}
 */
function getPoemsByGrade(grade) {
  return poemData[grade] || [];
}

/**
 * 获取所有诗列表
 * @returns {Array<{id: string, title: string, author: string, dynasty: string, content: string, type?: string}>}
 */
function getAllPoems() {
  var all = [];
  for (const grade of Object.keys(poemData)) {
    all = all.concat(poemData[grade]);
  }
  return all;
}

/**
 * 通过 id 获取诗
 * @param {string} id - 诗的 id，如 "g1s_p01"
 * @returns {Object|undefined}
 */
function getPoemById(id) {
  return _poemById[id];
}

/**
 * 通过标题获取诗
 * @param {string} title - 诗的标题
 * @returns {Object|undefined}
 */
function getPoemByTitle(title) {
  return _poemByTitle[title];
}

/**
 * 统计诗中出现的生字频率
 * @param {Object} poem - 诗词对象
 * @returns {Array<{char: string, count: number}>} 按频率降序排列
 */
function getCharFrequency(poem) {
  if (!poem || !poem.content) return [];
  var text = poem.content.replace(/[\s\n\r，。、；：！？''（）《》—…·\u3000]/g, '');
  var freq = {};
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    freq[ch] = (freq[ch] || 0) + 1;
  }
  var result = [];
  for (var c in freq) {
    result.push({ char: c, count: freq[c] });
  }
  result.sort(function(a, b) { return b.count - a.count; });
  return result;
}

module.exports = {
  GRADE_MAP: GRADE_MAP,
  getGradeList: getGradeList,
  getPoemsByGrade: getPoemsByGrade,
  getAllPoems: getAllPoems,
  getPoemById: getPoemById,
  getPoemByTitle: getPoemByTitle,
  getCharFrequency: getCharFrequency
};
