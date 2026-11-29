import { CHIPS_ENUMS } from "../enums/chipsEnums";
import heart from "../../../../../assets/icons/heart.svg"
import Analytics from "../../../../../assets/icons/analytics.svg";
import subsciption from "../../../../../assets/icons/subscription.svg";
import reports from "../../../../../assets/icons/reports.svg";
import suspends from "../../../../../assets/icons/suspens.svg";
import attendance from '../../../../../assets/icons/profile1.svg'
import trainees from '../../../../../assets/icons/trophy.svg'
import plans from '../../../../../assets/icons/massage.svg'
import coaches from '../../../../../assets/icons/group1.svg'

export const CHIPS_ICON_CONSTANT={
    [CHIPS_ENUMS.GYM]:heart,
    [CHIPS_ENUMS.ANALYTICS]:Analytics,
    [CHIPS_ENUMS.SUBSCRIPTION]:subsciption,
    [CHIPS_ENUMS.REPORTS]:reports,
    [CHIPS_ENUMS.SUSPENDS]:suspends,
    [CHIPS_ENUMS.GYMPROFILE]:heart,
    [CHIPS_ENUMS.ATTENDANCE]:attendance,
    [CHIPS_ENUMS.COACHES]:coaches,
    [CHIPS_ENUMS.PLANS]:plans,
    [CHIPS_ENUMS.TRAINEES]:trainees,
    [CHIPS_ENUMS.SUBSCRIPTIONSTATUS]:Analytics,

}