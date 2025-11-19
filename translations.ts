
import { Language } from './types';

interface Translation {
  appTitle: string;
  navAbout: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDesc: string;
  formTitle: string;
  formSubtitle: string;
  labelDestination: string;
  placeholderDestination: string;
  labelDuration: string;
  labelBudget: string;
  labelCompanion: string;
  labelInterests: string;
  btnGenerate: string;
  btnGenerating: string;
  loadingMsg: string;
  budgetOptions: Record<string, string>;
  companionOptions: Record<string, string>;
  interests: Record<string, string>;
  
  // Route Selection
  routeTitle: string;
  routeSubtitle: string;
  routeSelectBtn: string;
  routeSelecting: string;
  routeHighlights: string;

  // Itinerary
  startOver: string;
  share: string;
  linkCopied: string;
  edit: string;
  done: string;
  localFlavors: string;
  packingEssentials: string;
  activitiesPlanned: string;
  day: string;
  dayPrefix: string;
  daySuffix: string;
  
  // Errors
  errorRoutes: string;
  errorItinerary: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    appTitle: "WanderPlan AI",
    navAbout: "About",
    heroTitle: "Discover your next",
    heroSubtitle: "great adventure",
    heroDesc: "Custom itineraries tailored to your style, budget, and interests. Generated instantly by AI.",
    formTitle: "Plan Your Dream Trip",
    formSubtitle: "Tell us your preferences, and AI will craft the perfect itinerary.",
    labelDestination: "Where to?",
    placeholderDestination: "e.g., Tokyo, Paris, Bali",
    labelDuration: "Duration (Days)",
    labelBudget: "Budget",
    labelCompanion: "Who's coming?",
    labelInterests: "Interests",
    btnGenerate: "Generate Itinerary",
    btnGenerating: "Generating Plan...",
    loadingMsg: "Crafting your detailed daily schedule...",
    budgetOptions: {
      Budget: "Budget",
      Moderate: "Moderate",
      Luxury: "Luxury"
    },
    companionOptions: {
      Solo: "Solo",
      Couple: "Couple",
      Family: "Family",
      Friends: "Friends"
    },
    interests: {
      "History & Culture": "History & Culture",
      "Food & Dining": "Food & Dining",
      "Nature & Hiking": "Nature & Hiking",
      "Art & Museums": "Art & Museums",
      "Relaxation & Spa": "Relaxation & Spa",
      "Nightlife": "Nightlife",
      "Adventure & Sports": "Adventure & Sports",
      "Shopping": "Shopping",
      "Photography": "Photography",
      "Hidden Gems": "Hidden Gems"
    },
    routeTitle: "Choose Your Path",
    routeSubtitle: "We found 3 unique ways to experience your destination.",
    routeSelectBtn: "Select This Route",
    routeSelecting: "Generating Plan...",
    routeHighlights: "Highlights",
    startOver: "Start Over",
    share: "Share",
    linkCopied: "Link Copied!",
    edit: "Edit Plan",
    done: "Done",
    localFlavors: "Local Flavors",
    packingEssentials: "Packing Essentials",
    activitiesPlanned: "activities planned",
    day: "Day",
    dayPrefix: "Day ",
    daySuffix: "",
    errorRoutes: "Could not generate route options. Please try again.",
    errorItinerary: "Something went wrong while generating your plan. Please try again."
  },
  zh: {
    appTitle: "WanderPlan AI",
    navAbout: "关于我们",
    heroTitle: "开启您的",
    heroSubtitle: "下一场冒险",
    heroDesc: "为您量身定制的旅行计划，涵盖风格、预算和兴趣。AI 即时生成。",
    formTitle: "规划您的梦想之旅",
    formSubtitle: "告诉我们要去哪，AI 为您打造完美行程。",
    labelDestination: "目的地",
    placeholderDestination: "例如：东京、巴黎、云南",
    labelDuration: "天数",
    labelBudget: "预算",
    labelCompanion: "同行伙伴",
    labelInterests: "兴趣爱好",
    btnGenerate: "生成行程",
    btnGenerating: "正在生成...",
    loadingMsg: "正在精心制作您的每日详细行程...",
    budgetOptions: {
      Budget: "经济型",
      Moderate: "舒适型",
      Luxury: "豪华型"
    },
    companionOptions: {
      Solo: "独自一人",
      Couple: "情侣/夫妻",
      Family: "家庭出游",
      Friends: "朋友结伴"
    },
    interests: {
      "History & Culture": "历史文化",
      "Food & Dining": "美食探店",
      "Nature & Hiking": "自然风光",
      "Art & Museums": "艺术博物馆",
      "Relaxation & Spa": "休闲疗养",
      "Nightlife": "夜生活",
      "Adventure & Sports": "户外冒险",
      "Shopping": "购物狂欢",
      "Photography": "摄影采风",
      "Hidden Gems": "小众秘境"
    },
    routeTitle: "选择您的路线",
    routeSubtitle: "我们为您找到了 3 种独特的旅行方式。",
    routeSelectBtn: "选择此路线",
    routeSelecting: "生成计划中...",
    routeHighlights: "亮点",
    startOver: "重新开始",
    share: "分享",
    linkCopied: "链接已复制！",
    edit: "编辑行程",
    done: "完成",
    localFlavors: "推荐美食",
    packingEssentials: "行李清单",
    activitiesPlanned: "项活动",
    day: "第", 
    dayPrefix: "第 ",
    daySuffix: " 天",
    errorRoutes: "无法生成路线选项，请重试。",
    errorItinerary: "生成计划时出错，请重试。"
  }
};
