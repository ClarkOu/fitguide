# MVP 具体规划

## MVP 目标

验证核心假设：**用 AI 生成的标准动作视频讲解，能够获得用户认可并产生留存。**

范围：**30 个核心动作 + 移动端优先响应式 Web + 基础分类与搜索 + 可分享的动作详情页 + 数据埋点。**

---

## 一、动作库（30个核心动作）

按动作模式覆盖 7 大类，每类选最具代表性、最高频的动作。

### 蹲（Squat Pattern）— 5个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| squat-bodyweight | 自重深蹲 | Bodyweight Squat | 无 | 1 |
| squat-goblet | 酒杯式深蹲 | Goblet Squat | 壶铃/哑铃 | 2 |
| squat-barbell-back | 杠铃背蹲 | Barbell Back Squat | 杠铃 | 3 |
| squat-bulgarian | 保加利亚分腿蹲 | Bulgarian Split Squat | 哑铃 | 3 |
| squat-front | 前蹲 | Barbell Front Squat | 杠铃 | 4 |

### 髋铰链（Hip Hinge Pattern）— 5个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| hinge-rdl-db | 哑铃罗马尼亚硬拉 | DB Romanian Deadlift | 哑铃 | 2 |
| hinge-deadlift | 传统硬拉 | Conventional Deadlift | 杠铃 | 4 |
| hinge-hip-thrust | 臀桥/臀推 | Hip Thrust | 哑铃/杠铃 | 2 |
| hinge-kb-swing | 壶铃摆 | Kettlebell Swing | 壶铃 | 3 |
| hinge-goodmorning | 早安式 | Good Morning | 杠铃 | 3 |

### 水平推（Horizontal Push）— 4个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| push-h-pushup | 标准俯卧撑 | Push-Up | 无 | 1 |
| push-h-bench-barbell | 杠铃卧推 | Barbell Bench Press | 杠铃 | 3 |
| push-h-bench-db | 哑铃卧推 | DB Bench Press | 哑铃 | 2 |
| push-h-cable-fly | 绳索夹胸 | Cable Fly | 龙门架 | 2 |

### 垂直推（Vertical Push）— 3个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| push-v-ohp-barbell | 杠铃过头推举 | Barbell Overhead Press | 杠铃 | 3 |
| push-v-ohp-db | 哑铃肩推 | DB Shoulder Press | 哑铃 | 2 |
| push-v-lateral-raise | 哑铃侧平举 | Lateral Raise | 哑铃 | 1 |

### 水平拉（Horizontal Pull）— 4个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| pull-h-row-barbell | 杠铃俯身划船 | Barbell Bent-Over Row | 杠铃 | 3 |
| pull-h-row-db | 单臂哑铃划船 | Single-Arm DB Row | 哑铃 | 2 |
| pull-h-row-cable | 坐姿绳索划船 | Seated Cable Row | 绳索 | 2 |
| pull-h-facepull | 面拉 | Face Pull | 绳索 | 2 |

### 垂直拉（Vertical Pull）— 4个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| pull-v-pullup | 引体向上 | Pull-Up | 单杠 | 3 |
| pull-v-chinup | 正握引体向上 | Chin-Up | 单杠 | 3 |
| pull-v-lat-pulldown | 高位下拉 | Lat Pulldown | 器械 | 2 |
| pull-v-straight-arm | 直臂下压 | Straight-Arm Pulldown | 绳索 | 2 |

### 核心（Core）— 5个
| ID | 中文名 | 英文名 | 器械 | 难度 |
|---|---|---|---|---|
| core-plank | 平板支撑 | Plank | 无 | 1 |
| core-deadbug | 死虫式 | Dead Bug | 无 | 2 |
| core-hanging-knee | 悬挂抬膝 | Hanging Knee Raise | 单杠 | 2 |
| core-ab-wheel | 腹轮 | Ab Wheel Rollout | 腹轮 | 3 |
| core-pallof-press | Pallof 推举 | Pallof Press | 绳索 | 2 |

---

## 二、全部30个动作完整数据

```json
[
  {
    "id": "squat-bodyweight",
    "name": { "zh": "自重深蹲", "en": "Bodyweight Squat" },
    "movement_pattern": "squat",
    "muscles": {
      "primary": ["股四头肌", "臀大肌"],
      "secondary": ["腘绳肌", "小腿三头肌"],
      "stabilizer": ["竖脊肌", "腹横肌"]
    },
    "equipment": [],
    "difficulty": 1,
    "key_points": [
      "双脚与肩同宽，脚尖微微外展约30度",
      "下蹲时膝盖沿脚尖方向推出，不内扣",
      "保持胸椎直立，核心收紧",
      "尽量下蹲至髋低于膝（全蹲），初学者可至大腿平行地面",
      "起立时用脚跟发力，想象踩穿地板"
    ],
    "common_mistakes": [
      "膝盖内扣",
      "脚跟离地",
      "上身过度前倾",
      "下蹲深度不够"
    ],
    "breathing": "下蹲时吸气，起立时呼气",
    "sets_reps": {
      "strength": "3组 × 5次（含额外负重）",
      "hypertrophy": "3组 × 15-20次",
      "endurance": "3组 × 25-30次"
    },
    "related": ["squat-goblet", "squat-barbell-back", "hinge-hip-thrust"],
    "videos": {
      "side": "videos/squat-bodyweight-side.mp4",
      "front": "videos/squat-bodyweight-front.mp4"
    }
  },
  {
    "id": "squat-goblet",
    "name": { "zh": "酒杯式深蹲", "en": "Goblet Squat" },
    "movement_pattern": "squat",
    "muscles": {
      "primary": ["股四头肌", "臀大肌"],
      "secondary": ["腘绳肌", "内收肌"],
      "stabilizer": ["竖脊肌", "腹横肌", "前核心"]
    },
    "equipment": ["dumbbell"],
    "difficulty": 2,
    "key_points": [
      "双手握住哑铃一端，贴近胸口，手肘朝下",
      "脚尖外展约45度，站距略宽于肩",
      "下蹲时用手肘推开膝盖内侧，帮助髋外展",
      "保持躯干直立，前置重量有助于对抗前倾",
      "下蹲至全蹲深度，停顿1秒后起立"
    ],
    "common_mistakes": [
      "哑铃远离身体导致重心前移",
      "膝盖内扣不用手肘推开",
      "深度不足",
      "起立时膝盖锁死"
    ],
    "breathing": "下蹲时吸气，起立时呼气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-15次",
      "endurance": "3组 × 20次"
    },
    "related": ["squat-bodyweight", "squat-barbell-back", "squat-bulgarian"],
    "videos": {
      "side": "videos/squat-goblet-side.mp4",
      "front": "videos/squat-goblet-front.mp4"
    }
  },
  {
    "id": "squat-barbell-back",
    "name": { "zh": "杠铃背蹲", "en": "Barbell Back Squat" },
    "movement_pattern": "squat",
    "muscles": {
      "primary": ["股四头肌", "臀大肌"],
      "secondary": ["腘绳肌", "小腿三头肌"],
      "stabilizer": ["竖脊肌", "腹横肌"]
    },
    "equipment": ["barbell", "squat-rack"],
    "difficulty": 3,
    "key_points": [
      "双脚与肩同宽或略宽，脚尖微微外展",
      "下蹲时膝盖沿脚尖方向推出，不内扣",
      "全程保持胸椎直立，避免过度前倾",
      "髋低于膝为全蹲，以目标决定深度",
      "起立时想象用脚跟踩穿地板"
    ],
    "common_mistakes": [
      "膝盖内扣（valgus collapse）",
      "脚跟离地",
      "过度前倾导致腰椎代偿",
      "下蹲时重心前移"
    ],
    "breathing": "下蹲前深吸气使用 Valsalva 呼吸法稳定腹压，起立至顶端后呼气",
    "sets_reps": {
      "strength": "4-5组 × 3-5次",
      "hypertrophy": "3-4组 × 8-12次",
      "endurance": "3组 × 15-20次"
    },
    "related": ["squat-front", "squat-bulgarian", "hinge-deadlift"],
    "videos": {
      "side": "videos/squat-barbell-back-side.mp4",
      "front": "videos/squat-barbell-back-front.mp4"
    }
  },
  {
    "id": "squat-bulgarian",
    "name": { "zh": "保加利亚分腿蹲", "en": "Bulgarian Split Squat" },
    "movement_pattern": "squat",
    "muscles": {
      "primary": ["股四头肌", "臀大肌"],
      "secondary": ["腘绳肌", "内收肌"],
      "stabilizer": ["臀中肌", "核心"]
    },
    "equipment": ["dumbbell", "bench"],
    "difficulty": 3,
    "key_points": [
      "后脚背放置于凳子上，前脚距凳子约一大步",
      "前脚膝盖追脚尖方向下蹲，不内扣",
      "躯干保持直立或微微前倾，不要塌腰",
      "后膝下降至距地面约2-3cm停止",
      "起立时主要用前脚发力，感受股四头肌和臀部收缩"
    ],
    "common_mistakes": [
      "前脚距离太近导致膝盖超过脚尖过多",
      "躯干过度前倾",
      "后膝触地造成代偿",
      "两侧用力不均"
    ],
    "breathing": "下蹲时吸气，起立时呼气",
    "sets_reps": {
      "strength": "4组 × 5-6次/侧",
      "hypertrophy": "3组 × 10-12次/侧",
      "endurance": "3组 × 15次/侧"
    },
    "related": ["squat-barbell-back", "hinge-rdl-db", "hinge-hip-thrust"],
    "videos": {
      "side": "videos/squat-bulgarian-side.mp4",
      "front": "videos/squat-bulgarian-front.mp4"
    }
  },
  {
    "id": "squat-front",
    "name": { "zh": "前蹲", "en": "Barbell Front Squat" },
    "movement_pattern": "squat",
    "muscles": {
      "primary": ["股四头肌", "臀大肌"],
      "secondary": ["腘绳肌", "上背部"],
      "stabilizer": ["竖脊肌", "腹横肌", "肩袖"]
    },
    "equipment": ["barbell", "squat-rack"],
    "difficulty": 4,
    "key_points": [
      "杠铃放置于前三角肌上，手肘高抬与地面平行",
      "握距与肩同宽，可交叉握或清洁握",
      "下蹲时躯干更加直立，因重心在身体前方",
      "膝盖前推幅度更大，踝关节灵活性要求高",
      "全程保持手肘高度，防止杠铃滚落"
    ],
    "common_mistakes": [
      "手肘下沉导致杠铃滚落",
      "踝关节灵活性不足导致脚跟抬起",
      "躯干过度前倾（失去前蹲比后蹲更直立的优势）",
      "膝盖内扣"
    ],
    "breathing": "Valsalva 呼吸法，下蹲前吸气憋气，起立后呼气",
    "sets_reps": {
      "strength": "4-5组 × 3-5次",
      "hypertrophy": "3-4组 × 6-10次",
      "endurance": "3组 × 12-15次"
    },
    "related": ["squat-barbell-back", "squat-goblet", "push-v-ohp-barbell"],
    "videos": {
      "side": "videos/squat-front-side.mp4",
      "front": "videos/squat-front-front.mp4"
    }
  },
  {
    "id": "hinge-rdl-db",
    "name": { "zh": "哑铃罗马尼亚硬拉", "en": "Dumbbell Romanian Deadlift" },
    "movement_pattern": "hip-hinge",
    "muscles": {
      "primary": ["腘绳肌", "臀大肌"],
      "secondary": ["竖脊肌", "内收肌"],
      "stabilizer": ["腹横肌", "斜方肌下束"]
    },
    "equipment": ["dumbbell"],
    "difficulty": 2,
    "key_points": [
      "站立，双手握哑铃于大腿前，掌心朝向身体",
      "髋部向后推，保持脊柱中立，略微屈膝",
      "哑铃沿腿部前侧向下滑，感受腘绳肌拉伸",
      "下降至小腿中部或感受到明显拉伸感时停止",
      "臀部向前推，回到起立位置"
    ],
    "common_mistakes": [
      "腰椎弯曲（猫背）",
      "膝盖伸得太直导致腘绳肌过度拉伸受伤",
      "哑铃远离腿部",
      "用腰而不是臀部发力起立"
    ],
    "breathing": "下降时吸气，起立时呼气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["hinge-deadlift", "hinge-hip-thrust", "squat-bulgarian"],
    "videos": {
      "side": "videos/hinge-rdl-db-side.mp4",
      "front": "videos/hinge-rdl-db-front.mp4"
    }
  },
  {
    "id": "hinge-deadlift",
    "name": { "zh": "传统硬拉", "en": "Conventional Deadlift" },
    "movement_pattern": "hip-hinge",
    "muscles": {
      "primary": ["臀大肌", "腘绳肌", "竖脊肌"],
      "secondary": ["股四头肌", "斜方肌", "背阔肌"],
      "stabilizer": ["腹横肌", "前锯肌"]
    },
    "equipment": ["barbell"],
    "difficulty": 4,
    "key_points": [
      "杠在脚背中段正上方，距胫骨约2-3cm",
      "屈髋屈膝握杆，肩胛骨在杠铃正上方",
      "背阔肌收紧（想象夹橘子），脊柱中立",
      "起拉时髋肩同步上升，杠铃贴腿而上",
      "锁定时臀肌收紧，髋部完全伸展，不过伸腰椎"
    ],
    "common_mistakes": [
      "杠铃离身体太远导致腰椎代偿",
      "起拉时髋部先升高（变成直腿硬拉）",
      "腰椎弯曲",
      "锁定时过度向后仰"
    ],
    "breathing": "起拉前深吸气 Valsalva，放下后呼气",
    "sets_reps": {
      "strength": "4-5组 × 1-5次",
      "hypertrophy": "3-4组 × 6-8次",
      "endurance": "3组 × 10-12次"
    },
    "related": ["hinge-rdl-db", "squat-barbell-back", "pull-h-row-barbell"],
    "videos": {
      "side": "videos/hinge-deadlift-side.mp4",
      "front": "videos/hinge-deadlift-front.mp4"
    }
  },
  {
    "id": "hinge-hip-thrust",
    "name": { "zh": "臀推", "en": "Hip Thrust" },
    "movement_pattern": "hip-hinge",
    "muscles": {
      "primary": ["臀大肌"],
      "secondary": ["腘绳肌", "股四头肌"],
      "stabilizer": ["腹横肌", "臀中肌"]
    },
    "equipment": ["barbell", "bench"],
    "difficulty": 2,
    "key_points": [
      "上背部（肩胛骨下缘）搭在凳子边缘",
      "杠铃置于髋骨处，使用软垫保护",
      "双脚踩地，膝盖约90度弯曲",
      "臀部向上推至髋部完全伸展，身体与地面平行",
      "顶端停顿1-2秒感受臀肌收缩，然后控制下降"
    ],
    "common_mistakes": [
      "下背部过伸而非臀部发力",
      "凳子高度不对导致动作受限",
      "膝盖外翻或内扣",
      "顶端没有完全锁定"
    ],
    "breathing": "上推时呼气，下降时吸气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-15次",
      "endurance": "3组 × 20次"
    },
    "related": ["hinge-rdl-db", "squat-bulgarian", "squat-bodyweight"],
    "videos": {
      "side": "videos/hinge-hip-thrust-side.mp4",
      "front": "videos/hinge-hip-thrust-front.mp4"
    }
  },
  {
    "id": "hinge-kb-swing",
    "name": { "zh": "壶铃摆", "en": "Kettlebell Swing" },
    "movement_pattern": "hip-hinge",
    "muscles": {
      "primary": ["臀大肌", "腘绳肌"],
      "secondary": ["竖脊肌", "核心", "肩部"],
      "stabilizer": ["背阔肌", "前锯肌"]
    },
    "equipment": ["kettlebell"],
    "difficulty": 3,
    "key_points": [
      "双脚略宽于肩，脚尖微微外展",
      "壶铃置于双脚前方约30cm处",
      "用髋铰链而非蹲的方式启动，臀部向后推",
      "用髋部爆发性向前推动壶铃，手臂不主动抬举",
      "壶铃摆至肩膀高度时臀肌完全收缩锁定，然后控制回落"
    ],
    "common_mistakes": [
      "用手臂抬举而非髋部发力",
      "蹲式而非铰链式启动",
      "腰椎过伸或屈曲",
      "壶铃回落时没有控制，冲击下背部"
    ],
    "breathing": "壶铃下摆时吸气，上摆时呼气",
    "sets_reps": {
      "strength": "5组 × 5次（重量）",
      "hypertrophy": "3组 × 15-20次",
      "endurance": "4组 × 30次 / 计时30秒"
    },
    "related": ["hinge-deadlift", "hinge-rdl-db", "hinge-hip-thrust"],
    "videos": {
      "side": "videos/hinge-kb-swing-side.mp4",
      "front": "videos/hinge-kb-swing-front.mp4"
    }
  },
  {
    "id": "hinge-goodmorning",
    "name": { "zh": "早安式", "en": "Good Morning" },
    "movement_pattern": "hip-hinge",
    "muscles": {
      "primary": ["腘绳肌", "竖脊肌"],
      "secondary": ["臀大肌", "内收肌"],
      "stabilizer": ["腹横肌", "斜方肌"]
    },
    "equipment": ["barbell"],
    "difficulty": 3,
    "key_points": [
      "杠铃置于上斜方肌（与背蹲相同位置）",
      "双脚与肩同宽，膝盖略微弯曲",
      "髋部向后推，躯干前倾，保持脊柱绝对中立",
      "下降至躯干接近平行地面或腘绳肌感到明显拉伸",
      "臀部向前推，回到直立位"
    ],
    "common_mistakes": [
      "腰椎弯曲（最常见且最危险的错误）",
      "膝盖伸直太多",
      "重量过大导致动作变形",
      "颈部过伸"
    ],
    "breathing": "前倾时吸气，起立时呼气",
    "sets_reps": {
      "strength": "4组 × 5-6次",
      "hypertrophy": "3组 × 8-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["hinge-rdl-db", "hinge-deadlift", "squat-barbell-back"],
    "videos": {
      "side": "videos/hinge-goodmorning-side.mp4",
      "front": "videos/hinge-goodmorning-front.mp4"
    }
  },
  {
    "id": "push-h-pushup",
    "name": { "zh": "标准俯卧撑", "en": "Push-Up" },
    "movement_pattern": "horizontal-push",
    "muscles": {
      "primary": ["胸大肌", "三头肌"],
      "secondary": ["前三角肌"],
      "stabilizer": ["前锯肌", "腹横肌", "臀大肌"]
    },
    "equipment": [],
    "difficulty": 1,
    "key_points": [
      "双手略宽于肩，手指朝前或微微外展",
      "全身保持一条直线，从头到脚跟",
      "手肘下降时约与躯干成45度角，不要完全外展",
      "胸口几乎触地时停顿，然后推起至手臂完全伸直",
      "核心和臀部全程收紧，不塌腰不翘臀"
    ],
    "common_mistakes": [
      "塌腰（臀部下垂）",
      "翘臀（臀部抬高）",
      "手肘过度外展90度",
      "头部前伸，颈部塌陷"
    ],
    "breathing": "下降时吸气，推起时呼气",
    "sets_reps": {
      "strength": "4组 × 5次（含负重）",
      "hypertrophy": "3组 × 10-20次",
      "endurance": "3组 × 最大次数"
    },
    "related": ["push-h-bench-barbell", "push-h-bench-db", "core-plank"],
    "videos": {
      "side": "videos/push-h-pushup-side.mp4",
      "front": "videos/push-h-pushup-front.mp4"
    }
  },
  {
    "id": "push-h-bench-barbell",
    "name": { "zh": "杠铃卧推", "en": "Barbell Bench Press" },
    "movement_pattern": "horizontal-push",
    "muscles": {
      "primary": ["胸大肌（中下束）", "三头肌"],
      "secondary": ["前三角肌"],
      "stabilizer": ["前锯肌", "菱形肌", "肩袖"]
    },
    "equipment": ["barbell", "bench", "rack"],
    "difficulty": 3,
    "key_points": [
      "仰卧于凳上，眼睛在杠铃正下方，自然拱背",
      "双脚平踩地面，肩胛骨收拢下沉并贴于凳面",
      "握距略宽于肩，下放至胸口下部（乳头连线）",
      "手肘角度约45-75度，不要完全垂直躯干",
      "推起时沿弧线轨迹，杠铃锁定在肩关节正上方"
    ],
    "common_mistakes": [
      "肩胛骨没有回收导致肩关节受伤",
      "杠铃触胸位置过高（触颈部）",
      "手肘完全外展90度",
      "臀部离开凳面借力"
    ],
    "breathing": "下放时吸气，推起时呼气（大重量使用 Valsalva）",
    "sets_reps": {
      "strength": "4-5组 × 3-5次",
      "hypertrophy": "3-4组 × 8-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["push-h-pushup", "push-h-bench-db", "push-h-cable-fly"],
    "videos": {
      "side": "videos/push-h-bench-barbell-side.mp4",
      "front": "videos/push-h-bench-barbell-front.mp4"
    }
  },
  {
    "id": "push-h-bench-db",
    "name": { "zh": "哑铃卧推", "en": "Dumbbell Bench Press" },
    "movement_pattern": "horizontal-push",
    "muscles": {
      "primary": ["胸大肌", "三头肌"],
      "secondary": ["前三角肌"],
      "stabilizer": ["肩袖", "前锯肌"]
    },
    "equipment": ["dumbbell", "bench"],
    "difficulty": 2,
    "key_points": [
      "仰卧于凳上，哑铃置于胸侧，掌心朝前",
      "肩胛骨收拢下沉，自然拱背",
      "下放时哑铃可略微旋转（顶端中立握，底端中立或旋后）",
      "活动范围比杠铃更大，胸肌可以充分拉伸",
      "推起至顶端时哑铃可以相互靠拢（增加峰值收缩）"
    ],
    "common_mistakes": [
      "哑铃过重导致控制失误，损伤肩关节",
      "两侧用力不均",
      "肩胛骨没有固定",
      "手腕向后折"
    ],
    "breathing": "下放时吸气，推起时呼气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-15次",
      "endurance": "3组 × 15-20次"
    },
    "related": ["push-h-bench-barbell", "push-h-pushup", "push-h-cable-fly"],
    "videos": {
      "side": "videos/push-h-bench-db-side.mp4",
      "front": "videos/push-h-bench-db-front.mp4"
    }
  },
  {
    "id": "push-h-cable-fly",
    "name": { "zh": "绳索夹胸", "en": "Cable Fly" },
    "movement_pattern": "horizontal-push",
    "muscles": {
      "primary": ["胸大肌（内侧）"],
      "secondary": ["前三角肌"],
      "stabilizer": ["三头肌", "肩袖"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "龙门架调至胸部高度，单手握绳索D环",
      "站立或半弓步，躯干前倾约10-20度",
      "双臂向中间画弧，手肘略微弯曲保持固定角度",
      "在身体中线处停顿1-2秒，感受胸肌峰值收缩",
      "控制绳索向后展开，充分拉伸胸肌"
    ],
    "common_mistakes": [
      "手肘弯曲角度不固定（像推胸动作）",
      "躯干过度前倾",
      "借用上身摆动完成动作",
      "没有在顶端停顿"
    ],
    "breathing": "展开时吸气，夹合时呼气",
    "sets_reps": {
      "strength": "不适合极重训练",
      "hypertrophy": "3-4组 × 12-15次",
      "endurance": "3组 × 20次"
    },
    "related": ["push-h-bench-barbell", "push-h-bench-db", "push-h-pushup"],
    "videos": {
      "side": "videos/push-h-cable-fly-side.mp4",
      "front": "videos/push-h-cable-fly-front.mp4"
    }
  },
  {
    "id": "push-v-ohp-barbell",
    "name": { "zh": "杠铃过头推举", "en": "Barbell Overhead Press" },
    "movement_pattern": "vertical-push",
    "muscles": {
      "primary": ["三角肌（前中束）", "三头肌"],
      "secondary": ["上胸大肌", "斜方肌上束"],
      "stabilizer": ["肩袖", "竖脊肌", "腹横肌"]
    },
    "equipment": ["barbell"],
    "difficulty": 3,
    "key_points": [
      "杠铃置于锁骨处，握距略宽于肩",
      "站立，核心收紧，臀肌夹紧稳定躯干",
      "推举时杠铃轨迹微微向后绕过头部，不是垂直上升",
      "顶端杠铃在耳朵正上方，手臂完全锁定，肩胛上旋",
      "下放至锁骨，保持全程控制"
    ],
    "common_mistakes": [
      "腰椎过伸借力（用下背部拱起代替肩部力量）",
      "杠铃轨迹向前而不是垂直或略向后",
      "没有完全锁定顶端",
      "手腕向后折"
    ],
    "breathing": "推举时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4-5组 × 3-5次",
      "hypertrophy": "3-4组 × 6-10次",
      "endurance": "3组 × 12-15次"
    },
    "related": ["push-v-ohp-db", "push-v-lateral-raise", "pull-v-pullup"],
    "videos": {
      "side": "videos/push-v-ohp-barbell-side.mp4",
      "front": "videos/push-v-ohp-barbell-front.mp4"
    }
  },
  {
    "id": "push-v-ohp-db",
    "name": { "zh": "哑铃肩推", "en": "Dumbbell Shoulder Press" },
    "movement_pattern": "vertical-push",
    "muscles": {
      "primary": ["三角肌（前中束）", "三头肌"],
      "secondary": ["上胸大肌", "斜方肌上束"],
      "stabilizer": ["肩袖", "核心"]
    },
    "equipment": ["dumbbell", "bench"],
    "difficulty": 2,
    "key_points": [
      "坐于有靠背的凳上，哑铃置于耳朵两侧，掌心朝前",
      "推举时哑铃可以略微内收，顶端时哑铃距离缩短",
      "不要完全锁死手肘，保留微小弯曲",
      "控制下放至哑铃与耳朵齐平，充分拉伸三角肌",
      "躯干保持直立，不借用背部弯曲"
    ],
    "common_mistakes": [
      "下放不足，动作幅度过短",
      "躯干后仰借力",
      "两侧不对称",
      "颈部前伸"
    ],
    "breathing": "推举时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["push-v-ohp-barbell", "push-v-lateral-raise", "pull-h-facepull"],
    "videos": {
      "side": "videos/push-v-ohp-db-side.mp4",
      "front": "videos/push-v-ohp-db-front.mp4"
    }
  },
  {
    "id": "push-v-lateral-raise",
    "name": { "zh": "哑铃侧平举", "en": "Lateral Raise" },
    "movement_pattern": "vertical-push",
    "muscles": {
      "primary": ["三角肌中束"],
      "secondary": ["三角肌前后束", "斜方肌上束"],
      "stabilizer": ["肩袖", "核心"]
    },
    "equipment": ["dumbbell"],
    "difficulty": 1,
    "key_points": [
      "站立，躯干微微前倾约10-15度",
      "手肘略微弯曲（约10-15度），保持全程固定",
      "向两侧平举哑铃，上升至与肩齐平（不超过）",
      "大拇指一侧略低于小拇指一侧，哑铃前倾有助于孤立中束",
      "1-2秒缓慢控制下放，不要甩回"
    ],
    "common_mistakes": [
      "重量过大，用斜方肌代偿（耸肩完成动作）",
      "手肘弯曲过多变成划船动作",
      "上举超过肩膀高度",
      "借用躯干摆动"
    ],
    "breathing": "上举时呼气，下放时吸气",
    "sets_reps": {
      "strength": "不适合极重训练",
      "hypertrophy": "3-4组 × 12-15次",
      "endurance": "3组 × 20-25次"
    },
    "related": ["push-v-ohp-db", "push-v-ohp-barbell", "pull-h-facepull"],
    "videos": {
      "side": "videos/push-v-lateral-raise-side.mp4",
      "front": "videos/push-v-lateral-raise-front.mp4"
    }
  },
  {
    "id": "pull-h-row-barbell",
    "name": { "zh": "杠铃俯身划船", "en": "Barbell Bent-Over Row" },
    "movement_pattern": "horizontal-pull",
    "muscles": {
      "primary": ["背阔肌", "菱形肌", "斜方肌中下束"],
      "secondary": ["二头肌", "后三角肌"],
      "stabilizer": ["竖脊肌", "腹横肌"]
    },
    "equipment": ["barbell"],
    "difficulty": 3,
    "key_points": [
      "双脚与肩同宽，髋铰链前倾至约45度，脊柱中立",
      "握距与肩同宽或略宽，可正握或反握",
      "下拉时以肘部为发力点，肘部向后方驱动",
      "杠铃拉至下腹部（腹股沟区域），不是上腹",
      "顶端停顿1秒感受背部收缩，控制下放"
    ],
    "common_mistakes": [
      "躯干过于竖立变成直立划船",
      "用二头肌借力而非背部主导",
      "腰椎弯曲",
      "借用躯干摆动弹起杠铃"
    ],
    "breathing": "拉起时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4-5组 × 4-6次",
      "hypertrophy": "3-4组 × 8-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["pull-h-row-db", "pull-h-row-cable", "pull-v-pullup"],
    "videos": {
      "side": "videos/pull-h-row-barbell-side.mp4",
      "front": "videos/pull-h-row-barbell-front.mp4"
    }
  },
  {
    "id": "pull-h-row-db",
    "name": { "zh": "单臂哑铃划船", "en": "Single-Arm Dumbbell Row" },
    "movement_pattern": "horizontal-pull",
    "muscles": {
      "primary": ["背阔肌", "菱形肌"],
      "secondary": ["二头肌", "后三角肌", "斜方肌"],
      "stabilizer": ["竖脊肌", "核心"]
    },
    "equipment": ["dumbbell", "bench"],
    "difficulty": 2,
    "key_points": [
      "同侧手和膝盖支撑于凳上，躯干平行于地面",
      "持哑铃的手臂自然下垂，肩胛骨放松",
      "以肘部为发力点向后上方拉，哑铃朝向髋部",
      "顶端时肘部高于背部，充分收缩背肌",
      "全程躯干不要旋转（高级者可有轻微旋转）"
    ],
    "common_mistakes": [
      "躯干旋转过多借力",
      "手肘朝外（激活后三角肌而非背阔）",
      "没有充分的顶端收缩",
      "用二头肌主导拉起"
    ],
    "breathing": "拉起时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4组 × 6-8次/侧",
      "hypertrophy": "3组 × 10-12次/侧",
      "endurance": "3组 × 15次/侧"
    },
    "related": ["pull-h-row-barbell", "pull-h-row-cable", "pull-v-pullup"],
    "videos": {
      "side": "videos/pull-h-row-db-side.mp4",
      "front": "videos/pull-h-row-db-front.mp4"
    }
  },
  {
    "id": "pull-h-row-cable",
    "name": { "zh": "坐姿绳索划船", "en": "Seated Cable Row" },
    "movement_pattern": "horizontal-pull",
    "muscles": {
      "primary": ["背阔肌", "菱形肌", "斜方肌中束"],
      "secondary": ["二头肌", "后三角肌"],
      "stabilizer": ["竖脊肌", "腹横肌"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "坐于划船器上，双脚踩踏板，膝盖微微弯曲",
      "握 V 型把手，拉前躯干微微前倾以拉伸背部",
      "以肘部为发力点向后拉，把手拉至腹部",
      "顶端时肩胛骨完全收拢，挺胸，停顿1秒",
      "控制回放，肩胛骨前伸时充分拉伸背部"
    ],
    "common_mistakes": [
      "躯干过度后仰借力",
      "用手臂肌肉而非背部主导",
      "肩胛骨没有完全收拢",
      "回放太快没有控制"
    ],
    "breathing": "拉起时呼气，回放时吸气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-15次",
      "endurance": "3组 × 15-20次"
    },
    "related": ["pull-h-row-db", "pull-h-row-barbell", "pull-v-lat-pulldown"],
    "videos": {
      "side": "videos/pull-h-row-cable-side.mp4",
      "front": "videos/pull-h-row-cable-front.mp4"
    }
  },
  {
    "id": "pull-h-facepull",
    "name": { "zh": "面拉", "en": "Face Pull" },
    "movement_pattern": "horizontal-pull",
    "muscles": {
      "primary": ["后三角肌", "肩袖（冈下肌、小圆肌）"],
      "secondary": ["菱形肌", "斜方肌中束"],
      "stabilizer": ["核心"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "龙门架调至面部高度，使用绳索把手",
      "双手握绳索两端，掌心朝内",
      "向后拉至面部高度，手肘保持高于肩膀",
      "拉至终点时手腕外旋，大拇指朝向脑后方向",
      "感受后三角肌和肩袖的收缩，控制回放"
    ],
    "common_mistakes": [
      "手肘低于肩膀（目标肌群转移至背阔）",
      "没有手腕外旋",
      "重量过大导致形式崩坏",
      "躯干后仰借力"
    ],
    "breathing": "拉起时呼气，回放时吸气",
    "sets_reps": {
      "strength": "不适合极重训练",
      "hypertrophy": "3-4组 × 15次",
      "endurance": "3组 × 20次"
    },
    "related": ["push-v-lateral-raise", "push-v-ohp-db", "pull-h-row-cable"],
    "videos": {
      "side": "videos/pull-h-facepull-side.mp4",
      "front": "videos/pull-h-facepull-front.mp4"
    }
  },
  {
    "id": "pull-v-pullup",
    "name": { "zh": "引体向上", "en": "Pull-Up" },
    "movement_pattern": "vertical-pull",
    "muscles": {
      "primary": ["背阔肌", "大圆肌"],
      "secondary": ["二头肌", "菱形肌", "后三角肌"],
      "stabilizer": ["核心", "前锯肌"]
    },
    "equipment": ["pull-up-bar"],
    "difficulty": 3,
    "key_points": [
      "正握（掌心朝前），握距略宽于肩",
      "死垂起始，肩胛骨下压（不要耸肩）",
      "以肘部向下向后驱动，想象把横杆拉向胸口",
      "拉至下巴高于横杆或胸口接触横杆",
      "全程控制，避免惯性甩动（kipping）"
    ],
    "common_mistakes": [
      "耸肩起始，没有激活背阔",
      "只用手臂力量，忽视背部",
      "动作幅度不足（不下放至死垂）",
      "用inertia摆动"
    ],
    "breathing": "拉起时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4-5组 × 3-5次（可负重）",
      "hypertrophy": "3-4组 × 6-10次",
      "endurance": "3组 × 最大次数"
    },
    "related": ["pull-v-chinup", "pull-v-lat-pulldown", "pull-h-row-barbell"],
    "videos": {
      "side": "videos/pull-v-pullup-side.mp4",
      "front": "videos/pull-v-pullup-front.mp4"
    }
  },
  {
    "id": "pull-v-chinup",
    "name": { "zh": "正握引体向上", "en": "Chin-Up" },
    "movement_pattern": "vertical-pull",
    "muscles": {
      "primary": ["背阔肌", "二头肌"],
      "secondary": ["大圆肌", "菱形肌"],
      "stabilizer": ["核心", "前锯肌"]
    },
    "equipment": ["pull-up-bar"],
    "difficulty": 3,
    "key_points": [
      "反握（掌心朝向自己），握距与肩同宽",
      "死垂起始，背阔肌激活肩胛下压",
      "拉至下巴过杆，胸口尽量靠近横杆",
      "相比正握引体，二头肌参与度更高",
      "全程控制，特别注意离心阶段"
    ],
    "common_mistakes": [
      "握距过宽（反握过宽对腕关节施压）",
      "动作不完整，不下放至死垂",
      "过度使用二头肌而忽视背阔激活",
      "身体摆动"
    ],
    "breathing": "拉起时呼气，下放时吸气",
    "sets_reps": {
      "strength": "4组 × 5次（可负重）",
      "hypertrophy": "3组 × 8-12次",
      "endurance": "3组 × 最大次数"
    },
    "related": ["pull-v-pullup", "pull-v-lat-pulldown", "pull-h-row-db"],
    "videos": {
      "side": "videos/pull-v-chinup-side.mp4",
      "front": "videos/pull-v-chinup-front.mp4"
    }
  },
  {
    "id": "pull-v-lat-pulldown",
    "name": { "zh": "高位下拉", "en": "Lat Pulldown" },
    "movement_pattern": "vertical-pull",
    "muscles": {
      "primary": ["背阔肌"],
      "secondary": ["二头肌", "菱形肌", "大圆肌"],
      "stabilizer": ["核心", "前锯肌"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "宽握正握，大腿固定在护腿垫下",
      "颈部微微后仰，胸口朝向把手方向",
      "以肘部向下向后驱动，把手拉至锁骨",
      "下拉到底时顶端收缩停顿1-2秒",
      "控制回放，感受背阔肌充分拉伸"
    ],
    "common_mistakes": [
      "把手拉至脑后（增加颈椎受伤风险）",
      "躯干后仰过多",
      "用二头肌主导而非背阔",
      "回放太快没有离心控制"
    ],
    "breathing": "下拉时呼气，回放时吸气",
    "sets_reps": {
      "strength": "4组 × 6-8次",
      "hypertrophy": "3组 × 10-15次",
      "endurance": "3组 × 15-20次"
    },
    "related": ["pull-v-pullup", "pull-v-chinup", "pull-h-row-cable"],
    "videos": {
      "side": "videos/pull-v-lat-pulldown-side.mp4",
      "front": "videos/pull-v-lat-pulldown-front.mp4"
    }
  },
  {
    "id": "pull-v-straight-arm",
    "name": { "zh": "直臂下压", "en": "Straight-Arm Pulldown" },
    "movement_pattern": "vertical-pull",
    "muscles": {
      "primary": ["背阔肌"],
      "secondary": ["大圆肌", "三头肌长头"],
      "stabilizer": ["核心", "前锯肌"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "龙门架调至顶部，握直杆或弯杆",
      "身体微微前倾，手臂伸直保持轻微弯曲（不锁死）",
      "以背阔肌发力，将杆从头顶位置下压至大腿两侧",
      "全程手肘保持固定角度，不弯曲",
      "下压到底时停顿1秒感受背阔收缩"
    ],
    "common_mistakes": [
      "手肘弯曲变成三头肌下压",
      "用躯干前倾帮助完成",
      "动作幅度不足，不上举至充分拉伸位",
      "重量过大导致形式崩坏"
    ],
    "breathing": "下压时呼气，上举时吸气",
    "sets_reps": {
      "strength": "不适合极重训练",
      "hypertrophy": "3-4组 × 12-15次",
      "endurance": "3组 × 15-20次"
    },
    "related": ["pull-v-lat-pulldown", "pull-v-pullup", "pull-h-row-cable"],
    "videos": {
      "side": "videos/pull-v-straight-arm-side.mp4",
      "front": "videos/pull-v-straight-arm-front.mp4"
    }
  },
  {
    "id": "core-plank",
    "name": { "zh": "平板支撑", "en": "Plank" },
    "movement_pattern": "core",
    "muscles": {
      "primary": ["腹横肌", "腹直肌"],
      "secondary": ["竖脊肌", "臀大肌"],
      "stabilizer": ["肩袖", "前锯肌", "股四头肌"]
    },
    "equipment": [],
    "difficulty": 1,
    "key_points": [
      "前臂支撑，肘部在肩膀正下方",
      "全身保持一条直线：从头到脚跟",
      "臀部下压防止塌腰，但也不要翘臀",
      "颈部保持中立，不低头不仰头",
      "腹部向内收、向上提，不是向外鼓"
    ],
    "common_mistakes": [
      "臀部下垂（塌腰）",
      "臀部抬高（翘臀）",
      "头部下垂或颈部紧绷",
      "憋气（保持正常呼吸）"
    ],
    "breathing": "保持正常呼吸，不憋气",
    "sets_reps": {
      "strength": "3-5组 × 20-30秒",
      "hypertrophy": "3组 × 45-60秒",
      "endurance": "3组 × 90-120秒"
    },
    "related": ["core-deadbug", "push-h-pushup", "core-ab-wheel"],
    "videos": {
      "side": "videos/core-plank-side.mp4",
      "front": "videos/core-plank-front.mp4"
    }
  },
  {
    "id": "core-deadbug",
    "name": { "zh": "死虫式", "en": "Dead Bug" },
    "movement_pattern": "core",
    "muscles": {
      "primary": ["腹横肌", "腹直肌"],
      "secondary": ["髋屈肌", "竖脊肌"],
      "stabilizer": ["肩袖", "核心深层稳定肌"]
    },
    "equipment": [],
    "difficulty": 2,
    "key_points": [
      "仰卧，下背部贴紧地面（全程保持）",
      "手臂垂直举起，膝盖弯曲90度抬起",
      "对侧手臂与腿同步向远端伸展（右手 + 左腿）",
      "伸展时下背部不能离开地面",
      "收回后换对侧，缓慢控制，每次约3-4秒"
    ],
    "common_mistakes": [
      "下背部拱起离地",
      "动作太快靠惯性而非控制",
      "手臂和腿不对称伸展",
      "憋气"
    ],
    "breathing": "伸展时呼气，收回时吸气",
    "sets_reps": {
      "strength": "3组 × 5次/侧",
      "hypertrophy": "3组 × 8-10次/侧",
      "endurance": "3组 × 12次/侧"
    },
    "related": ["core-plank", "core-pallof-press", "core-ab-wheel"],
    "videos": {
      "side": "videos/core-deadbug-side.mp4",
      "front": "videos/core-deadbug-top.mp4"
    }
  },
  {
    "id": "core-hanging-knee",
    "name": { "zh": "悬挂抬膝", "en": "Hanging Knee Raise" },
    "movement_pattern": "core",
    "muscles": {
      "primary": ["腹直肌（下段）", "髋屈肌"],
      "secondary": ["腹横肌", "前锯肌"],
      "stabilizer": ["握力肌群", "肩袖"]
    },
    "equipment": ["pull-up-bar"],
    "difficulty": 2,
    "key_points": [
      "双手握杆，身体自然下垂，轻度收腹",
      "以腹肌发力将膝盖拉向胸口，而非单纯屈髋",
      "上升至骨盆后倾（下背部略微向上弯曲）",
      "顶端停顿1秒，然后控制下放至完全伸直",
      "避免身体摆动，保持静止后再做下一次"
    ],
    "common_mistakes": [
      "借用身体摆动的惯性",
      "只是屈髋而没有腹肌主动卷曲",
      "下放太快，没有离心控制",
      "没有完全伸直就开始下一次"
    ],
    "breathing": "抬起时呼气，下放时吸气",
    "sets_reps": {
      "strength": "3-4组 × 8次",
      "hypertrophy": "3组 × 12-15次",
      "endurance": "3组 × 20次"
    },
    "related": ["core-ab-wheel", "core-plank", "pull-v-pullup"],
    "videos": {
      "side": "videos/core-hanging-knee-side.mp4",
      "front": "videos/core-hanging-knee-front.mp4"
    }
  },
  {
    "id": "core-ab-wheel",
    "name": { "zh": "腹轮", "en": "Ab Wheel Rollout" },
    "movement_pattern": "core",
    "muscles": {
      "primary": ["腹直肌", "腹横肌"],
      "secondary": ["背阔肌", "三头肌"],
      "stabilizer": ["竖脊肌", "肩袖"]
    },
    "equipment": ["ab-wheel"],
    "difficulty": 3,
    "key_points": [
      "跪姿起始（初学），腹轮在膝盖正下方",
      "核心收紧，向前滚动时躯干保持中立脊柱",
      "滚动至身体接近但不触地（保持张力）",
      "用腹肌收缩将身体拉回，不是靠手臂推",
      "高级者可从站立位开始（龙旗变体）"
    ],
    "common_mistakes": [
      "腰椎塌陷（最危险的形式错误）",
      "用手臂推回而非腹肌拉回",
      "滚动过远超出控制范围",
      "初学者跳过跪姿版本"
    ],
    "breathing": "前滚时吸气，收回时呼气",
    "sets_reps": {
      "strength": "3-4组 × 5-8次",
      "hypertrophy": "3组 × 10-12次",
      "endurance": "3组 × 15次"
    },
    "related": ["core-plank", "core-hanging-knee", "core-deadbug"],
    "videos": {
      "side": "videos/core-ab-wheel-side.mp4",
      "front": "videos/core-ab-wheel-front.mp4"
    }
  },
  {
    "id": "core-pallof-press",
    "name": { "zh": "Pallof 推举", "en": "Pallof Press" },
    "movement_pattern": "core",
    "muscles": {
      "primary": ["腹横肌", "腹斜肌"],
      "secondary": ["竖脊肌", "臀中肌"],
      "stabilizer": ["肩袖", "核心深层肌群"]
    },
    "equipment": ["cable-machine"],
    "difficulty": 2,
    "key_points": [
      "站于龙门架侧面，绳索调至胸口高度",
      "侧身站立，双手握绳索把手置于胸口",
      "推出时手臂完全伸直，抵抗绳索拉力保持躯干正面朝前",
      "保持停顿1-2秒后收回，全程核心抗旋转",
      "身体不能随绳索方向旋转，这是动作的核心目的"
    ],
    "common_mistakes": [
      "躯干随绳索旋转（失去抗旋转效果）",
      "憋气",
      "站距过近导致难度过低",
      "上半身倾斜而非保持竖直"
    ],
    "breathing": "推出时呼气，收回时吸气，全程核心收紧",
    "sets_reps": {
      "strength": "3-4组 × 8次/侧",
      "hypertrophy": "3组 × 12次/侧",
      "endurance": "3组 × 15次/侧"
    },
    "related": ["core-deadbug", "core-plank", "pull-h-row-cable"],
    "videos": {
      "side": "videos/core-pallof-press-side.mp4",
      "front": "videos/core-pallof-press-front.mp4"
    }
  }
]
```

---

## 三、Seedance 2.0 Prompt 清单（完整 60 条）

### Prompt 统一约定（所有动作共用）
```
角色基准：A professional fitness coach, athletic and lean build, 
         wearing fitted black training shorts and grey athletic top
环境基准：Modern professional gym, clean equipment, soft studio lighting, 
         white background wall
风格基准：Cinematic quality, 4K, smooth slow motion, full movement cycle loop
```

**每个动作生成 2 条视频：侧面视图 + 正面视图，共 30 × 2 = 60 条**

---

### 蹲类 Prompts（10 条）

**自重深蹲 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a bodyweight squat, strict side view. Feet shoulder-width apart, toes slightly out. 
Descending with knees tracking over toes, hips dropping below parallel, torso 
remaining upright. Smooth controlled tempo, full cycle from standing to bottom 
and back. Modern gym background, cinematic 4K, slow motion loop.
```

**自重深蹲 - 正面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a bodyweight squat, strict front view. Both knees tracking over respective toes, 
symmetrical movement, hips descending evenly. Full movement cycle. Modern gym 
background, cinematic 4K, slow motion loop.
```

**酒杯式深蹲 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a goblet squat, strict side view. Holding a dumbbell vertically at chest height with 
both hands, feet slightly wider than shoulder-width, toes out. Squatting deep with 
elbows pushing knees outward, torso upright, full depth below parallel. Controlled 
cycle. Modern gym, cinematic 4K, slow motion loop.
```

**酒杯式深蹲 - 正面**
```
A professional fitness coach, athletic build, performing a goblet squat, strict 
front view. Dumbbell held at chest, wide stance, knees tracking wide over toes, 
symmetrical deep squat, elbows inside knees at bottom. Full movement cycle. 
Modern gym, cinematic 4K, slow motion loop.
```

**杠铃背蹲 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a barbell back squat, strict side view. Barbell positioned on upper traps, feet 
shoulder-width, toes slightly out. Deep descent with hips below knees, maintaining 
upright torso, driving through heels on ascent. Smooth controlled tempo, full cycle. 
Modern gym with squat rack, cinematic 4K, slow motion loop.
```

**杠铃背蹲 - 正面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a barbell back squat, strict front view. Barbell across upper traps, symmetrical 
descent, knees tracking over toes without caving inward. Full range of motion cycle. 
Modern gym with squat rack, cinematic 4K, slow motion loop.
```

**保加利亚分腿蹲 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a Bulgarian split squat, strict side view. Rear foot elevated on a bench, holding 
dumbbells at sides. Front knee tracking over toes, descending until rear knee 
nearly touches floor, torso upright throughout. Full controlled cycle. Modern gym, 
cinematic 4K, slow motion loop.
```

**保加利亚分腿蹲 - 正面**
```
A professional fitness coach, athletic build, performing a Bulgarian split squat, 
front-facing view. Rear foot on bench behind, dumbbells in each hand. Controlled 
descent showing front knee tracking, stable torso, symmetrical upper body. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**前蹲 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a barbell front squat, strict side view. Barbell resting on front deltoids with 
elbows raised high, clean grip. Extremely upright torso throughout descent, knees 
pushing forward, deep squat position. Controlled ascent. Full cycle. Modern gym 
with squat rack, cinematic 4K, slow motion loop.
```

**前蹲 - 正面**
```
A professional fitness coach, athletic build, performing a barbell front squat, 
strict front view. Barbell across anterior deltoids, elbows pointed forward at 
shoulder height. Symmetrical descent with knees pushing outward, upright posture. 
Full range of motion cycle. Modern gym with squat rack, cinematic 4K, slow motion loop.
```

---

### 髋铰链类 Prompts（10 条）

**罗马尼亚硬拉 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a dumbbell Romanian deadlift, strict side view. Standing tall, hinging at hips 
while pushing them back, dumbbells sliding close to legs, slight knee bend, flat 
back throughout. Feeling hamstring stretch at bottom, driving hips forward to return. 
Full controlled cycle. Modern gym, cinematic 4K, slow motion loop.
```

**罗马尼亚硬拉 - 正面**
```
A professional fitness coach, athletic build, performing a dumbbell Romanian deadlift, 
strict front view. Holding dumbbells in front of thighs, hinging forward symmetrically, 
dumbbells descending close to legs, maintaining flat back. Full controlled cycle. 
Modern gym, cinematic 4K, slow motion loop.
```

**传统硬拉 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a conventional barbell deadlift, strict side view. Bar over mid-foot, hip hinge 
to grip, lats engaged, neutral spine throughout lift. Bar staying close to body 
on ascent, hips and shoulders rising together. Lock out at top. Full controlled 
cycle. Modern gym, cinematic 4K, slow motion loop.
```

**传统硬拉 - 正面**
```
A professional fitness coach, athletic build, performing a conventional barbell 
deadlift, strict front view. Wide stance with barbell between legs, gripping bar 
symmetrically, back flat, pulling bar straight up close to shins. Full lockout 
at top. Controlled cycle. Modern gym, cinematic 4K, slow motion loop.
```

**臀推 - 侧面**
```
A professional fitness coach, athletic build, performing a barbell hip thrust, 
strict side view. Upper back on bench, barbell across hip crease with pad, feet 
flat on floor. Driving hips up to full extension, squeezing glutes at top, 
controlled descent. Full movement cycle. Modern gym, cinematic 4K, slow motion loop.
```

**臀推 - 正面**
```
A professional fitness coach, athletic build, performing a barbell hip thrust, 
front view showing full setup. Upper back on bench, knees bent at 90 degrees at 
top position, barbell across hips, driving hips upward symmetrically. Glutes 
visibly contracted at lockout. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**壶铃摆 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a kettlebell swing, strict side view. Powerful hip hinge initiation, kettlebell 
swinging to shoulder height driven by hip extension not arms, hinging back on 
descent. Explosive yet controlled. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**壶铃摆 - 正面**
```
A professional fitness coach, athletic build, performing a kettlebell swing, 
front view. Wide stance, kettlebell swinging from between legs upward to chest 
height, explosive hip drive, arms passive. Both sides of body symmetrical. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**早安式 - 侧面**
```
A professional fitness coach, athletic build, black shorts and grey top, performing 
a good morning exercise with barbell, strict side view. Barbell on upper traps, 
feet shoulder-width, slight knee bend. Hip hinge forward until torso near-parallel 
to floor, maintaining flat back and neutral spine throughout. Driving hips forward 
to return. Full controlled cycle. Modern gym, cinematic 4K, slow motion loop.
```

**早安式 - 正面**
```
A professional fitness coach, athletic build, performing a barbell good morning, 
front view showing forward hinge. Barbell on traps, symmetrical forward lean, flat 
back maintained throughout movement. Return to upright position. Full cycle. 
Modern gym, cinematic 4K, slow motion loop.
```

---

### 推类 Prompts（14 条）

**俯卧撑 - 侧面**
```
A professional fitness coach, athletic build, performing a push-up, strict side view. 
Perfect plank position, hands shoulder-width, elbows at 45 degrees from torso. 
Chest nearly touching floor at bottom, full lockout at top, rigid body throughout. 
Full controlled cycle. Modern gym, cinematic 4K, slow motion loop.
```

**俯卧撑 - 正面**
```
A professional fitness coach, athletic build, performing a push-up, front view at 
ground level. Hands shoulder-width, body perfectly straight, descending symmetrically 
until chest near floor, pressing back to lockout. Elbows at 45 degrees visible. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**杠铃卧推 - 侧面**
```
A professional fitness coach, athletic build, performing a barbell bench press, 
strict side view. Lying on bench, slight arch, feet flat. Bar descending to lower 
chest, elbows at 45-75 degrees, controlled touch and press to lockout. Full cycle. 
Modern gym with bench and rack, cinematic 4K, slow motion loop.
```

**杠铃卧推 - 正面**
```
A professional fitness coach, athletic build, performing a barbell bench press, 
front view from above bench angle. Lying on bench, barbell lowering symmetrically 
to chest, then pressing to lockout. Elbows angle visible. Modern gym with bench 
and rack, cinematic 4K, slow motion loop.
```

**哑铃卧推 - 侧面**
```
A professional fitness coach, athletic build, performing a dumbbell bench press, 
strict side view. Lying on bench, dumbbells at chest level, pressing upward in 
slight arc, controlled descent with greater range of motion than barbell. 
Full cycle. Modern gym with bench, cinematic 4K, slow motion loop.
```

**哑铃卧推 - 正面**
```
A professional fitness coach, athletic build, performing a dumbbell bench press, 
front view. Lying on bench, two dumbbells pressing symmetrically upward, meeting 
at top, controlled lowering. Wider range of motion than barbell version. 
Full cycle. Modern gym with bench, cinematic 4K, slow motion loop.
```

**绳索夹胸 - 侧面**
```
A professional fitness coach, athletic build, performing a cable chest fly, strict 
side view. Standing with cable handles at chest height, slight forward lean, arms 
sweeping inward in an arc with fixed elbow bend, meeting in front of chest. 
Controlled return to stretched position. Full cycle. Modern gym with cable machine, 
cinematic 4K, slow motion loop.
```

**绳索夹胸 - 正面**
```
A professional fitness coach, athletic build, performing a cable chest fly, strict 
front view. Standing centered between two cable stacks, both arms sweeping inward 
symmetrically to midline, pausing at center, controlled return. Full arc visible. 
Full cycle. Modern gym with dual cable machine, cinematic 4K, slow motion loop.
```

**杠铃过头推举 - 侧面**
```
A professional fitness coach, athletic build, performing a standing barbell overhead 
press, strict side view. Bar at collarbone level, pressing directly overhead to 
full lockout, bar ending above ears, core braced throughout. Controlled descent. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**杠铃过头推举 - 正面**
```
A professional fitness coach, athletic build, performing a standing barbell overhead 
press, strict front view. Bar at shoulder level, pressing symmetrically overhead 
to full lockout with arms straight, controlled descent back to shoulders. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**哑铃肩推 - 侧面**
```
A professional fitness coach, athletic build, performing a seated dumbbell shoulder 
press, strict side view. Sitting on upright bench, dumbbells at ear level, pressing 
upward and slightly inward to lockout, controlled descent back to ear level. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**哑铃肩推 - 正面**
```
A professional fitness coach, athletic build, performing a seated dumbbell shoulder 
press, strict front view. Both dumbbells at ear height, pressing symmetrically 
overhead, arms reaching full extension, controlled return. Upright torso visible. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**哑铃侧平举 - 侧面**
```
A professional fitness coach, athletic build, performing dumbbell lateral raises, 
strict side view. Slight forward lean of torso, raising one dumbbell up to shoulder 
height with fixed elbow bend, controlling descent. Profile showing arc of movement. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**哑铃侧平举 - 正面**
```
A professional fitness coach, athletic build, performing dumbbell lateral raises, 
strict front view. Standing with slight forward lean, raising dumbbells to shoulder 
height in an arc with slight elbow bend, controlling descent slowly. Both arms 
symmetrical. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

---

### 拉类 Prompts（18 条）

**杠铃俯身划船 - 侧面**
```
A professional fitness coach, athletic build, performing a barbell bent-over row, 
strict side view. Hinging at hips to 45 degrees, flat back, pulling bar to lower 
rib cage, elbows close to body, squeezing back at top. Controlled descent. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**杠铃俯身划船 - 正面**
```
A professional fitness coach, athletic build, performing a barbell bent-over row, 
front view. Torso hinged forward, pulling barbell upward to lower abdomen 
symmetrically, elbows driving backward, upper back contracted. Controlled return. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**单臂哑铃划船 - 侧面**
```
A professional fitness coach, athletic build, performing a single-arm dumbbell row, 
strict side view. One hand and knee on bench, pulling dumbbell to hip height, 
elbow driving back, chest remaining parallel to floor. Controlled descent. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**单臂哑铃划船 - 正面**
```
A professional fitness coach, athletic build, performing a single-arm dumbbell row, 
angled front view. Braced on bench, pulling dumbbell upward to hip, elbow high. 
Minimal torso rotation, back muscles visibly engaged at top. Controlled lowering. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**坐姿绳索划船 - 侧面**
```
A professional fitness coach, athletic build, performing a seated cable row, strict 
side view. Sitting upright on rowing machine, slight forward lean at start, pulling 
V-bar handle to abdomen, shoulder blades fully retracted at finish, controlled 
return with full scapular protraction. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**坐姿绳索划船 - 正面**
```
A professional fitness coach, athletic build, performing a seated cable row, front 
view. Sitting facing cable machine, pulling handle symmetrically to abdomen, chest 
up, shoulders pulled back and together, controlled return with arms extending fully. 
Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

**面拉 - 侧面**
```
A professional fitness coach, athletic build, performing a cable face pull, 
strict side view. Rope attachment at face height, pulling to forehead level with 
elbows high and wide, external rotation at end range, controlled return. 
Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

**面拉 - 正面**
```
A professional fitness coach, athletic build, performing a cable face pull, front 
view. Facing cable machine, pulling rope toward face with elbows flared outward 
above shoulders, wrists externally rotating at end range, hands ending beside ears. 
Controlled return. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**引体向上 - 侧面**
```
A professional fitness coach, athletic build, performing a pull-up, strict side view. 
Dead hang start, pulling chest to bar with elbows driving down, chin clearing bar 
at top, full controlled descent back to dead hang. No kipping. Full cycle. 
Modern gym with pull-up bar, cinematic 4K, slow motion loop.
```

**引体向上 - 正面**
```
A professional fitness coach, athletic build, performing a pull-up, strict front 
view. Wide overhand grip, hanging from bar, pulling upward symmetrically, chin 
clearing bar, full controlled descent. Back muscles visibly engaging. No swinging. 
Full cycle. Modern gym with pull-up bar, cinematic 4K, slow motion loop.
```

**正握引体向上 - 侧面**
```
A professional fitness coach, athletic build, performing a chin-up, strict side view. 
Underhand shoulder-width grip, dead hang, pulling chest toward bar with biceps and 
lats engaged, chin clearing bar at top, full controlled descent. Full cycle. 
Modern gym with pull-up bar, cinematic 4K, slow motion loop.
```

**正握引体向上 - 正面**
```
A professional fitness coach, athletic build, performing a chin-up, strict front 
view. Underhand grip shoulder-width, hanging symmetrically, pulling upward until 
chin over bar, controlled descent to full hang. Biceps and back muscles engaged. 
Full cycle. Modern gym with pull-up bar, cinematic 4K, slow motion loop.
```

**高位下拉 - 侧面**
```
A professional fitness coach, athletic build, performing a lat pulldown, strict side 
view. Wide overhand grip on bar, sitting with thighs secured, slight torso lean back, 
pulling bar to upper chest level, elbows driving down, full lat contraction at bottom, 
controlled return. Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

**高位下拉 - 正面**
```
A professional fitness coach, athletic build, performing a lat pulldown, strict front 
view. Wide grip bar, pulling bar symmetrically to upper chest, elbows flaring outward 
and downward, lats contracting fully, controlled return to full arm extension. 
Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

**直臂下压 - 侧面**
```
A professional fitness coach, athletic build, performing a straight-arm lat pulldown, 
strict side view. Cable set at top, holding bar with slight elbow bend, torso 
angled forward, sweeping arms downward in an arc to thighs using lats, not triceps. 
Arms remaining straight throughout. Controlled return. Full cycle. Modern gym, 
cinematic 4K, slow motion loop.
```

**直臂下压 - 正面**
```
A professional fitness coach, athletic build, performing a straight-arm lat pulldown, 
front view. Facing cable stack, both arms extended, pulling bar downward symmetrically 
to thighs in a wide arc, lats engaged, arms remaining straight. Controlled return 
overhead. Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

---

### 核心类 Prompts（10 条）

**平板支撑 - 侧面**
```
A professional fitness coach, athletic build, performing a plank, strict side view. 
Perfect straight line from head to heels, forearms on floor, hips neither sagging 
nor raised, neck neutral, bracing core. Static hold with subtle breathing visible. 
Modern gym, cinematic 4K.
```

**平板支撑 - 正面**
```
A professional fitness coach, athletic build, performing a plank, front view looking 
down the body. Forearms on floor, looking toward camera, perfect neutral neck, 
body forming one rigid line from head to toe. Core braced, glutes tight. Static 
hold. Modern gym floor, cinematic 4K.
```

**死虫式 - 侧面**
```
A professional fitness coach, athletic build, performing a dead bug exercise, 
strict side view. Lying on back, arms vertical, knees at 90 degrees. Simultaneously 
extending opposite arm and leg toward floor while lower back stays pressed to ground, 
returning and alternating sides. Slow controlled movement. Full cycle. 
Modern gym floor, cinematic 4K, slow motion loop.
```

**死虫式 - 俯视**
```
A professional fitness coach, athletic build, performing a dead bug exercise, 
top-down overhead view. Lying on back, extending opposite arm and leg in controlled 
alternating pattern, lower back flat to floor, movement symmetrical and deliberate. 
Full cycle clearly visible from above. Modern gym floor, cinematic 4K, slow motion loop.
```

**悬挂抬膝 - 侧面**
```
A professional fitness coach, athletic build, performing hanging knee raises, 
strict side view. Dead hang from bar, pulling knees to chest using abs not hip 
flexors, controlling descent to full extension. No swinging. Full cycle. 
Modern gym with pull-up bar, cinematic 4K, slow motion loop.
```

**悬挂抬膝 - 正面**
```
A professional fitness coach, athletic build, performing hanging knee raises, 
front view. Hanging from pull-up bar, pulling both knees up to chest symmetrically, 
no rotation or swinging, controlled descent to full hang. Core visibly engaged. 
Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**腹轮 - 侧面**
```
A professional fitness coach, athletic build, performing ab wheel rollout from knees, 
strict side view. Kneeling, rolling wheel forward until body nearly parallel to 
floor while maintaining neutral spine, pulling back using core. Full controlled 
cycle. Modern gym, cinematic 4K, slow motion loop.
```

**腹轮 - 正面**
```
A professional fitness coach, athletic build, performing ab wheel rollout, front view 
at low angle. Starting in kneeling position, rolling forward symmetrically, body 
extending in straight line overhead, core maintaining tension throughout, pulling 
back to start. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

**Pallof 推举 - 侧面**
```
A professional fitness coach, athletic build, performing a Pallof press, strict side 
view. Standing sideways to cable machine at chest height, hands at sternum, pressing 
handles straight out in front while resisting rotational pull. Torso perfectly still. 
Hold, return. Full cycle. Modern gym with cable machine, cinematic 4K, slow motion loop.
```

**Pallof 推举 - 正面**
```
A professional fitness coach, athletic build, performing a Pallof press, front view. 
Standing facing camera with cable pulling from one side at chest height, pressing 
both hands straight out in front, resisting rotation, torso facing forward. 
Controlled press and return. Full cycle. Modern gym, cinematic 4K, slow motion loop.
```

---

## 四、用户旅程

### 4.1 用户是谁

**用户 A：健身新手（0-12 个月）**
- 知道要练但不知道怎么安排，容易三天打鱼两天晒网
- 核心痛点：**没有计划感，不知道今天该练什么**
- 想要的：有人告诉我今天练哪几个动作，做完打个勾，有成就感

**用户 B：有规律训练者（1-3 年）**
- 动作大致会做，但细节不确定
- 核心痛点：**某个动作做着不对劲，想快速对照标准**
- 想要的：训练中能快速查一个动作，不打断节奏

两类用户都需要这个产品，但**留住用户 A 才有留存**——用户 B 用完即走，用户 A 每天来打卡。

---

### 4.2 流量从哪里来

| 入口 | 场景 | 预估占比 |
|------|------|---------|
| 朋友分享链接 | "这个可以，你看看" | 55% |
| 搜索动作名称 | Google 搜"深蹲标准动作" | 35% |
| 直接访问 | 记住了网址 / 书签 | 10% |

**关键结论**：大多数人首次落地的是动作详情页，不是首页。先让内容打动人，再让他们去选计划。

---

### 4.3 旅程一：首次访客（未登录）

这是所有用户的起点，目标是让他们在没有账号的情况下感受到价值。

```
朋友发来链接，落地到"罗马尼亚硬拉"详情页
        ↓
首屏：视频自动播放（静音循环）—— 3 秒内看到动作
        ↓
往下滑：5 条要领，扫一遍
        ↓
继续滑：常见错误 → "脚跟离地" → 发现自己一直在犯
        ↓
切换正面视图看一下
        ↓
点击底部"相关动作" → 进入"传统硬拉"
        ↓
底部浮现 Banner："选一套训练计划，每天打卡记录进度 →"
        ↓
点击 → 跳到计划选择页 → 触发注册
```

**未登录状态下可做的事（不设任何拦截）：**
- 浏览全部 30 个动作
- 看所有视频（侧面/正面切换）
- 看动作要领、常见错误、呼吸节奏
- 搜索和筛选

**未登录状态下做不了的事（触发注册）：**
- 选择训练计划
- 打卡记录
- 查看历史记录

---

### 4.4 旅程二：注册

注册门槛要极低，原则是**不问多余的信息**。

```
点击"选训练计划" → 弹出底部注册弹层（非页面跳转）
        ↓
选项：Google 一键登录 / 邮箱注册
        ↓
完成后：弹层关闭，直接进入计划选择页
        ↓
不打断之前的浏览流程
```

注册时只收集：**邮箱（或 Google UID）+ 密码**，其余一律不问。  
昵称、头像、健身目标等——等用户开始打卡后再在个人页引导填写。

---

### 4.5 旅程三：选训练计划（首次登录后）

新用户登录后第一件事：选一套预置计划。

**MVP 预置 4 套计划：**

| 计划代号 | 名称 | 频率 | 目标人群 |
|---------|------|------|---------|
| `plan-3day-full` | 全身训练 · 3天/周 | 周一/三/五 | 完全新手，刚开始 |
| `plan-4day-ul` | 上下肢分化 · 4天/周 | 周一/二/四/五 | 有一定基础 |
| `plan-3day-push-pull-legs` | 推拉腿 · 3天/周 | 周一/三/五 | 中级，器械齐全 |
| `plan-2day-minimal` | 极简 · 2天/周 | 周末 | 上班族，时间少 |

选计划页展示：计划名称、每周几天、每次约多少分钟、涉及哪些器械、适合什么水平。

```
展示 4 张计划卡片
        ↓
用户点击一张，展开详情（每天练哪几个动作，预计时长）
        ↓
点击"选这个计划，开始训练" → 保存到云端账号
        ↓
跳转到"今日训练"页
```

---

### 4.6 旅程四：每日训练（核心高频路径）

这是留存飞轮的核心，用户每次训练都会走一遍。

```
[触发点]
到了训练日，打开 App / 网站

        ↓

[今日训练页]
显示：今天是"全身训练 Week 3 Day 2"
动作列表（例如 5 个动作）：
  □ 杠铃背蹲   3组×8次
  □ 罗马尼亚硬拉  3组×10次
  □ 杠铃卧推   3组×8次
  □ 单臂哑铃划船  3组×10次/侧
  □ 平板支撑   3组×45秒

        ↓

[点击某个动作]
侧滑或跳转到该动作详情页
看视频，看要领，确认姿势
        ↓
退回今日训练页

        ↓

[做完一个动作]
点击勾选框 ✓ → 动作变灰，产生轻微震动反馈
        ↓

[全部完成]
弹出完成动画："今天完成了！已连续训练 X 天 🔥"
自动保存打卡记录到云端
        ↓

[可选]
分享今日完成截图到朋友圈 / 微信
```

**关键细节：**
- 今日训练页必须是登录后的**首页默认落点**（不是动作库首页）
- 非训练日显示：下次训练在明天，可以预览明天的动作
- 训练中途退出，已勾选的保持状态（不能丢进度）

---

### 4.7 旅程五：回访用户（已登录老用户）

```
打开网站 → 直接进入"今日训练"页（如果今天是训练日）
                 ↓ 或者
         进入"打卡记录"页（如果今天完成了，来看成就感）

打卡记录页展示：
- 本月日历（训练日标绿点） 
- 当前连续天数
- 本月完成率
- 累计训练次数
```

---

### 4.8 注册节点的完整逻辑

```
任何页面点击：
  「选训练计划」
  「查看我的打卡记录」
  「开始今日训练」
        ↓
  → 未登录：触发注册/登录弹层
  → 已登录：直接进入目标页
```

注意：**动作浏览、视频观看永远不触发注册**，这是硬性规则。

---

### 4.9 断点分析（用户会在哪里离开）

| 断点 | 原因 | 解法 |
|------|------|------|
| 详情页视频没出来 | 网速慢 | 封面图占位，Stream CDN |
| 注册太繁琐 | 步骤多、需要填太多 | 只要邮箱+密码，或 Google 一键 |
| 选计划看不懂哪个适合自己 | 描述太抽象 | 每张卡片加"如果你…选这个" |
| 打卡页打开但不是训练日 | 不知道下次啥时候练 | 明确显示"下次训练：明天（周三）" |
| 完成后没有成就感 | 体验太平 | 完成动画 + 连续天数提示 |

---

### 4.10 MVP 核心指标

| 指标 | 目标值 | 验证什么 |
|------|--------|---------|
| 注册转化率（访客→注册） | ≥ 15% | 内容有没有打动人 |
| 计划选择率（注册→选计划） | ≥ 80% | 注册流程顺不顺 |
| 7 日打卡留存率 | ≥ 30% | 习惯有没有建立起来 |
| 每次训练平均完成动作数 | ≥ 4/5 | 计划难度合不合适 |
| 打卡中动作详情点击率 | ≥ 40% | 视频有没有在训练中被用到 |

**MVP 成功判定标准：**  
注册满 50 个用户，其中 15 个人在第 7 天仍然来打卡。  
→ 30% 7 日留存说明习惯飞轮已经形成，值得继续投入。

---

## 五、页面结构

### 5.1 页面清单

| 路径 | 名称 | 游客可访问 |
|------|------|-----------|
| `/` | 首页（动作库） | ✅ |
| `/exercise/:id` | 动作详情页 | ✅ |
| `/plans` | 训练计划选择页 | ❌ 需登录 |
| `/today` | 今日训练页 | ❌ 需登录 |
| `/history` | 打卡记录页 | ❌ 需登录 |
| `/auth` | 登录/注册页 | ✅ |

---

### 5.2 首页 `/`

- 顶部导航：Logo + 右上角登录按钮（未登录）/ 头像（已登录）
- 搜索框（置顶显眼位置，实时模糊匹配）
- 动作分类 Tab（通俗命名）：
  - 全部 / 深蹲 / 臀腿拉（硬拉臀推） / 胸部推 / 肩部推 / 背部拉 / 核心
- 动作卡片网格（视频封面 + 名称 + 难度点 + 器械标签）
- 底部悬浮 Banner（**仅未登录用户显示**）：  
  「📋 选一套训练计划，每天跟着练 →」

---

### 5.3 动作详情页 `/exercise/:id`

- **首屏**：视频播放器（自动播放、静音、循环），视角切换按钮（侧面 / 正面）
- 动作名称 + 难度 + 目标肌群标签
- 动作要领（5 条有序列表）
- 常见错误（警示样式，4 条）
- 呼吸节奏
- 建议组数（三种目标：力量 / 增肌 / 耐力）
- 相关动作（3 张卡片）
- 分享按钮（复制链接）
- 底部 Banner（如果未登录，同首页）

---

### 5.4 训练计划选择页 `/plans`（需登录）

- 4 张计划卡片，每张展示：名称、频率、时长、器械需求、适合人群
- 点击展开详情：每天的动作列表预览
- CTA 按钮：「选这个计划」→ 存入账号 → 跳转到今日训练页
- 已选计划的用户：显示当前计划 + 「切换计划」入口

---

### 5.5 今日训练页 `/today`（需登录）

- 顶部：「Week X · Day X」+ 计划名称
- 动作清单（勾选列表）：
  - 每行：动作名 + 组数次数 + 点击跳入详情 + 完成勾选框
- 底部：完成按钮（全部勾选后高亮）→ 点击触发完成动画
- 非训练日：提示下次训练时间 + 可预览下次动作

---

### 5.6 打卡记录页 `/history`（需登录）

- 当前连续打卡天数（大字显示，最醒目）
- 月日历视图（训练日标绿，休息日灰，今天高亮）
- 统计数字：本月完成次数 / 计划完成率 / 累计训练次数
- 历史记录列表：每条训练的日期 + 完成动作数

---

## 六、技术栈

### 前端
- **框架**：HTML + CSS + Vanilla JS（MVP 阶段无需框架）
- **视频**：`<video autoplay loop muted playsinline>` + MP4/WebM
- **样式**：CSS Variables + Flexbox/Grid，移动端优先（375px 基准）
- **数据**：`exercises.json` + `plans.json` 静态文件驱动内容

### 认证 + 数据存储
- **Supabase Auth**：邮箱注册/登录 + Google OAuth，开箱即用
- **Supabase Database（PostgreSQL）**：存储用户选择的计划、每次打卡记录
- **Row-Level Security（RLS）**：用户只能读写自己的数据，不需要额外写权限逻辑

核心数据表（两张即可）：

```sql
-- 用户当前计划
user_plans (
  user_id uuid references auth.users,
  plan_id text,          -- 对应 plans.json 中的计划 ID
  start_date date,
  current_week int,
  current_day int
)

-- 打卡记录
checkins (
  id uuid,
  user_id uuid references auth.users,
  plan_id text,
  week int,
  day int,
  completed_exercises text[],  -- 本次完成的动作 ID 列表
  completed_at timestamptz
)
```

### 后端
- **Cloudflare Workers**：埋点接口（`POST /api/track`），不涉及用户数据
- **Cloudflare Analytics Engine**：存储匿名行为埋点（页面 PV、视频播放、视角切换等）
- Supabase 直接从前端 JS SDK 调用，无需自建业务 API

### 视频存储
- **Cloudflare R2 + Stream**：存放 Seedance 2.0 生成的 60 条视频

### 部署
- **Cloudflare Pages**：静态文件 + Workers，git push 自动部署

---

## 七、执行步骤

```
Step 1：生成结构化数据（AI 完成）
  exercises.json  —— 30 个动作完整数据
  plans.json      —— 4 套训练计划 + 每天动作列表

Step 2：调用 Seedance 2.0 生成视频（需要 API Key）
  60 条视频（30个动作 × 侧面+正面）

Step 3：上传视频到 Cloudflare R2（需要 CF 账号）
  更新 exercises.json 中的视频 URL

Step 4：初始化 Supabase 项目（需要 Supabase 账号）
  建表、开启 RLS、配置 Google OAuth

Step 5：构建前端（AI 完成）
  index.html / exercise.html / plans.html
  today.html / history.html / auth.html
  style.css / app.js / auth.js / plan.js

Step 6：部署到 Cloudflare Pages
  git push 自动触发

Step 7：验证关键路径
  游客浏览 → 注册 → 选计划 → 打卡 → 记录同步 全链路跑通

Step 8：验证埋点数据
  确认匿名行为数据正常上报
```

**你需要准备的：**
1. Seedance 2.0 API Key
2. Cloudflare 账号（免费）
3. Supabase 账号（免费额度够 MVP）
