import { sendTextMessage } from '../utils/feishu'
import { existsSync } from 'node:fs'
import { saveAsJson } from '../utils/ConfigParserTemplate'
import { parseOrRetire, verifyExport, verifiedLayout } from './retired-tables'

import { parseMonstersConfig } from '../bytes2json/monsters'
import { parseBuffConfig } from '../bytes2json/buff'
import { parseAchievements } from '../bytes2json/achievement'
import { parseMovesConfig } from '../bytes2json/moves'
import { parseSuitConfig } from '../bytes2json/suit'
import { parseItemsOptimizeCatItems1Config } from '../bytes2json/itemsOptimizeCatItems1'
import { parseItemsOptimizeCatItems13Config } from '../bytes2json/itemsOptimizeCatItems13'
import { parseProfilephotoConfig } from '../bytes2json/profilePhoto'
import { parseEquipConfig } from '../bytes2json/equip'
import { parseSkillEffectConfig } from '../bytes2json/skillEffect'
import { parseEffectIconConfig } from '../bytes2json/effectIcon'
import { parseSkillTypesConfig } from '../bytes2json/skillTypes'
import { parseEffectInfoConfig } from '../bytes2json/effectInfo'
import { parseMintmarkConfig } from '../bytes2json/mintmark'
import { parseNewSuperDesignConfig } from '../bytes2json/newSuperDesign'
import { parsePetSkinConfig } from '../bytes2json/petSkin'
import { parsePetbookConfig } from '../bytes2json/petBook'
import { parseTypesRelationConfig } from '../bytes2json/typesRelation'
import { parseMintmarkElevareConfig } from '../bytes2json/mintmarkElevare'
import { parseLanternQuestionConfig } from '../bytes2json/lanternQuestion'
import { parsePeakBattleMonsConfig } from '../bytes2json/peakBattleMons'
import { parsePvpBanConfig } from '../bytes2json/pvpBan'
import { parsePvpBanExpertConfig } from '../bytes2json/pvpBanExpert'
import { parseEffectDesConfig } from '../bytes2json/effectDes'
import { parseAwakenDetail } from '../bytes2json/awakendetail'
import { parsePvpVoteConfig } from '../bytes2json/pvpVote'
import { parsePvpTaskConfig } from '../bytes2json/pvpTask'
import { parsePvpCostModeCostConfig } from '../bytes2json/pvpCostModeCost'
import { parsePvpCostModeVoteConfig } from '../bytes2json/pvpCostModeVote'
import { parsePvpCostModeVotePriceConfig } from '../bytes2json/pvpCostModeVotePrice'
import { parseLanguageConfig } from '../bytes2json/language'
import { parseAutocardBuffConfig } from '../bytes2json/autocardBuff'
import { parseAutocardConditionConfig } from '../bytes2json/autocardCondition'
import { parseAutocardContentConfig } from '../bytes2json/autocardContent'
import { parseAutocardEffectConfig } from '../bytes2json/autocardEffect'
import { parseAutocardEffectIconDesConfig } from '../bytes2json/autocardEffectIconDes'
import { parseAutocardNatureConfig } from '../bytes2json/autocardNature'
import { parseAutocardPlayerConfig } from '../bytes2json/autocardPlayer'
import { parseAutoCardRecomConfig } from '../bytes2json/autoCardRecom'
import { parseAutocardRoleConfig } from '../bytes2json/autocardRole'
import { parseAutocardSeasonConfig } from '../bytes2json/autocardSeason'
import { parseAutocardSeasonEffectConfig } from '../bytes2json/autocardSeasonEffect'
import { parseAutocardSkinConfig } from '../bytes2json/autocardSkin'
import { parseNewSeConfig } from '../bytes2json/newSe'
import { parsePetFriendsConfig } from '../bytes2json/petFriends'
import { parsePvpAchieveConfig } from '../bytes2json/pvpAchieve'
import { parseBossInfoConfig } from '../bytes2json/bossInfo'
import { parseBoxordinaryConfig } from '../bytes2json/boxordinary'
import { parseBraveGuideConfig } from '../bytes2json/braveGuide'
import { parseBraveLvConfig } from '../bytes2json/braveLv'
import { parseBraveTaskConfig } from '../bytes2json/braveTask'
import { parseChannelConfig } from '../bytes2json/channel'
import { parseChapterConfig } from '../bytes2json/chapter'
import { parseDailytaskConfig } from '../bytes2json/dailytask'
import { parseBtlConditionConfig } from '../bytes2json/btlCondition'
import { parseDailytaskGiftConfig } from '../bytes2json/dailytaskGift'
import { parseDrinkcheckpointConfig } from '../bytes2json/drinkcheckpoint'
import { parseDrinkrecipeConfig } from '../bytes2json/drinkrecipe'
import { parseDungeonEnterConfig } from '../bytes2json/dungeonEnter'
import { parseEmojiConfig } from '../bytes2json/emoji'
import { parseEventScheduleConfig } from '../bytes2json/eventSchedule'
import { parseExchangeCltConfig } from '../bytes2json/exchangeClt'
import { parseExplorationRewardConfig } from '../bytes2json/explorationReward'
import { parseExpressJumpConfig } from '../bytes2json/expressJump'
import { parseFurnitureConfig } from '../bytes2json/furniture'
import { parseGlobalNumberConfig } from '../bytes2json/globalNumber'
import { parseGlobalStrConfig } from '../bytes2json/globalStr'
import { parseGuidePetRecommendConfig } from '../bytes2json/guidePetRecommend'
import { parseHandbookBanConfig } from '../bytes2json/handbookBan'
import { parseHelperConfig } from '../bytes2json/helper'
import { parseHelpTipsConfig } from '../bytes2json/helpTips'
import { parseJumptargetConfig } from '../bytes2json/jumptarget'
import { parseLevelConditionConfig } from '../bytes2json/levelCondition'
import { parseLoginGiftConfig } from '../bytes2json/loginGift'
import { parseMallrefreshConfig } from '../bytes2json/mallrefresh'
import { parseMatchGameConfig } from '../bytes2json/matchGame'
import { parseMedaltaskConfig } from '../bytes2json/medaltask'
import { parseMiniGameConfig } from '../bytes2json/miniGame'
import { parseMonsterVideosConfig } from '../bytes2json/monsterVideos'
import { parseMonthpetConfig } from '../bytes2json/monthpet'
import { parseMountTailConfig } from '../bytes2json/mountTail'
import { parseNewBraveChallengeConfig } from '../bytes2json/newBraveChallenge'
import { parseNewBraveLvConfig } from '../bytes2json/newBraveLv'
import { parseNewBraveTaskConfig } from '../bytes2json/newBraveTask'
import { parseNewMonsterLevelConfig } from '../bytes2json/newMonsterLevel'
import { parseNewMonsterLevelBisaifuConfig } from '../bytes2json/newMonsterLevelBisaifu'
import { parseNewMonsterLevelTempConfig } from '../bytes2json/newMonsterLevelTemp'
import { parseNewSeerWelfareConfig } from '../bytes2json/newSeerWelfare'
import { parseNewSetGameConfig } from '../bytes2json/newSetGame'
import { parseNpcConfig } from '../bytes2json/npc'
import { parsePopupConfig } from '../bytes2json/popup'
import { parsePrivateCostDiamondRewardConfig } from '../bytes2json/privateCostDiamondReward'
import { parsePrivateShopConfig } from '../bytes2json/privateShop'
import { parsePrivateSignConfig } from '../bytes2json/privateSign'
import { parsePrivateTrainExtraRewardConfig } from '../bytes2json/privateTrainExtraReward'
import { parsePrivateTrainTaskConfig } from '../bytes2json/privateTrainTask'
import { parsePveBossExperienceTrainingConfig } from '../bytes2json/pveBossExperienceTraining'
import { parsePveBossLearningTrainingConfig } from '../bytes2json/pveBossLearningTraining'
import { parsePvpExpertSeasonrankConfig } from '../bytes2json/pvpExpertSeasonrank'
import { parsePvpHonorpantheonConfig } from '../bytes2json/pvpHonorpantheon'
import { parsePvpQuizshopConfig } from '../bytes2json/pvpQuizshop'
import { parsePvpQuiztaskConfig } from '../bytes2json/pvpQuiztask'
import { parsePvpRaceConfig } from '../bytes2json/pvpRace'
import { parsePvpRewardConfig } from '../bytes2json/pvpReward'
import { parsePvpShopConfig } from '../bytes2json/pvpShop'
import { parsePvpShopBisaifuConfig } from '../bytes2json/pvpShopBisaifu'
import { parseAchievementbonusConfig } from '../bytes2json/achievementbonus'
import { parseActiveSortConfig } from '../bytes2json/activeSort'
import { parseActiveSortBisaifuConfig } from '../bytes2json/activeSortBisaifu'
import { parseActivityCenterConfig } from '../bytes2json/activityCenter'
import { parseActivityCenterBisaifuConfig } from '../bytes2json/activityCenterBisaifu'
import { parseActivityShopConfigConfig } from '../bytes2json/activityShopConfig'
import { parseActivityTaskConfigConfig } from '../bytes2json/activityTaskConfig'
import { parseActivityTimeUpdateConfig } from '../bytes2json/activityTimeUpdate'
import { parseAdastraActivityRewardConfig } from '../bytes2json/adastraActivityReward'
import { parseAdAstraConditionConfig } from '../bytes2json/adAstraCondition'
import { parseAdAstraGalaxyConfig } from '../bytes2json/adAstraGalaxy'
import { parseAdAstraLevelConfig } from '../bytes2json/adAstraLevel'
import { parseAdAstraStarAwardConfig } from '../bytes2json/adAstraStarAward'
import { parseAnniversaryVaultConfig } from '../bytes2json/anniversaryVault'
import { parseArchivesBookConfig } from '../bytes2json/archivesBook'
import { parseArchivesStoryConfig } from '../bytes2json/archivesStory'
import { parseArchivesStoryTempConfig } from '../bytes2json/archivesStoryTemp'
import { parseAurumEndgameOptionsConfigConfig } from '../bytes2json/aurumEndgameOptionsConfig'
import { parseAutoCardbookConfig } from '../bytes2json/autoCardbook'
import { parseAutoCardBuffWikiConfig } from '../bytes2json/autoCardBuffWiki'

import { parseAutocardCVConfig } from '../bytes2json/autocardCV'
import { parseAutocardScreenConfig } from '../bytes2json/autocardScreen'
import { parseAutocardShopConfig } from '../bytes2json/autocardShop'
import { parseAutoCardVideoConfig } from '../bytes2json/autoCardVideo'
import { parseAutoOpenPanelConfig } from '../bytes2json/autoOpenPanel'
import { parseAwakenbossbuffConfig } from '../bytes2json/awakenbossbuff'
import { parseAwakenbossconfigConfig } from '../bytes2json/awakenbossconfig'
import { parseAwakenbosslevelConfig } from '../bytes2json/awakenbosslevel'
import { parseAwakenconditionConfig } from '../bytes2json/awakencondition'
import { parseAwakenlistConfig } from '../bytes2json/awakenlist'
import { parseBadgeBattlePassRewardConfig } from '../bytes2json/badgeBattlePassReward'
import { parseBadgeBattlePassTaskConfig } from '../bytes2json/badgeBattlePassTask'
import { parseBagTowerEquipEffectConfig } from '../bytes2json/bagTowerEquipEffect'
import { parseBagTowerEquipSynthesisConfig } from '../bytes2json/bagTowerEquipSynthesis'
import { parseBagTowerEquipUpgradeConfig } from '../bytes2json/bagTowerEquipUpgrade'
import { parseBagTowerMonsterConfig } from '../bytes2json/bagTowerMonster'
import { parseBagTowerPlaerExpConfig } from '../bytes2json/bagTowerPlaerExp'
import { parseBagTowerStageConfig } from '../bytes2json/bagTowerStage'
import { parseBagTowerStageFightConfig } from '../bytes2json/bagTowerStageFight'
import { parseBagTowerStageWaveConfig } from '../bytes2json/bagTowerStageWave'
import { parseBannerConfig } from '../bytes2json/banner'
import { parseBannerBisaifuConfig } from '../bytes2json/bannerBisaifu'
import { parseWishpetConfig } from '../bytes2json/wishpet'
import { parseWishpartConfig } from '../bytes2json/wishpart'
import { parseWishskinConfig } from '../bytes2json/wishskin'
import { parseWishsuitConfig } from '../bytes2json/wishsuit'
import { parseWishMintmarkConfig } from '../bytes2json/wishMintmark'

const failures: { name: string; error: string }[] = []
const retirementMode = verifyExport('./ConfigPackage')
const layout = verifiedLayout('./ConfigPackage')

function safeRun(name: string, fn: () => void) {
  try {
    fn()
    console.log(`✓ ${name} 解析成功`)
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    console.error(`✗ ${name} 解析失败:`, error)
    failures.push({ name, error: errorMsg })
  }
}

safeRun('monsters', () =>
  parseMonstersConfig('./ConfigPackage/export/monsters.bytes'),
)
safeRun('buff', () => parseBuffConfig('./ConfigPackage/export/buff.bytes'))
safeRun('achievements', () =>
  parseAchievements('./ConfigPackage/export/achievements.bytes'),
)
safeRun('moves', () => parseMovesConfig('./ConfigPackage/export/moves.bytes'))
safeRun('suit', () => parseSuitConfig('./ConfigPackage/export/suit.bytes'))
safeRun('itemsOptimizeCatItems1', () =>
  parseItemsOptimizeCatItems1Config(
    './ConfigPackage/export/itemsOptimizeCatItems1.bytes',
  ),
)
safeRun('itemsOptimizeCatItems13', () =>
  parseItemsOptimizeCatItems13Config(
    './ConfigPackage/export/itemsOptimizeCatItems13.bytes',
  ),
)
safeRun('profilephoto', () =>
  parseProfilephotoConfig('./ConfigPackage/export/profilephoto.bytes'),
)
safeRun('equip', () => parseEquipConfig('./ConfigPackage/export/equip.bytes'))
safeRun('skillEffect', () =>
  parseSkillEffectConfig('./ConfigPackage/export/skill_effect.bytes'),
)
safeRun('effectIcon', () =>
  parseEffectIconConfig('./ConfigPackage/export/effectIcon.bytes'),
)
safeRun('skillTypes', () =>
  parseSkillTypesConfig('./ConfigPackage/export/skillTypes.bytes'),
)
safeRun('effectInfo', () =>
  parseEffectInfoConfig('./ConfigPackage/export/effectInfo.bytes'),
)
safeRun('mintmark', () =>
  parseMintmarkConfig('./ConfigPackage/export/mintmark.bytes'),
)
safeRun('newSuperDesign', () => {
  parseNewSuperDesignConfig('./ConfigPackage/export/new_super_design.bytes')
})
safeRun('petSkin', () => {
  parsePetSkinConfig('./ConfigPackage/export/pet_skin.bytes')
})
safeRun('petBook', () => {
  parsePetbookConfig('./ConfigPackage/export/petbook.bytes')
})
safeRun('typesRelation', () => {
  parseTypesRelationConfig('./ConfigPackage/export/typesRelation.bytes')
})
safeRun('mintmarkElevare', () => {
  parseMintmarkElevareConfig('./ConfigPackage/export/mintmarkElevare.bytes')
})
safeRun('lanternQuestion', () => {
  parseLanternQuestionConfig('./ConfigPackage/export/lanternQuestion.bytes')
})
safeRun('peakBattleMons', () => {
  parsePeakBattleMonsConfig('./ConfigPackage/export/peak_battle_mons.bytes')
})
safeRun('pvpBan', () => {
  parsePvpBanConfig('./ConfigPackage/export/pvp_ban.bytes')
})
safeRun('pvpBanExpert', () => {
  parsePvpBanExpertConfig('./ConfigPackage/export/pvp_ban_expert.bytes')
})
safeRun('effectDes', () => {
  parseEffectDesConfig('./ConfigPackage/export/effectDes.bytes')
})
safeRun('awakendetail', () => {
  parseAwakenDetail('./ConfigPackage/export/awakendetail.bytes')
})
safeRun('pvpVote', () => {
  parsePvpVoteConfig('./ConfigPackage/export/pvp_vote.bytes')
})
safeRun('pvpTask', () => {
  parsePvpTaskConfig('./ConfigPackage/export/pvp_task.bytes')
})
safeRun('pvpCostMode_cost', () => {
  parsePvpCostModeCostConfig('./ConfigPackage/export/pvpCostMode_cost.bytes')
})
safeRun('pvpCostMode_vote', () => {
  parsePvpCostModeVoteConfig('./ConfigPackage/export/pvpCostMode_vote.bytes')
})
safeRun('pvpCostMode_votePrice', () => {
  parsePvpCostModeVotePriceConfig(
    './ConfigPackage/export/pvpCostMode_votePrice.bytes',
  )
})
safeRun('language', () => {
  parseLanguageConfig('./ConfigPackage/export/language.bytes')
})
safeRun('autocardBuff', () => {
  parseAutocardBuffConfig('./ConfigPackage/export/autocardBuff.bytes', layout)
})
safeRun('autocardCondition', () => {
  parseOrRetire('autocardCondition', './ConfigPackage/export/autocardCondition.bytes', retirementMode, parseAutocardConditionConfig)
})
safeRun('autocardContent', () => {
  parseAutocardContentConfig('./ConfigPackage/export/autocardContent.bytes')
})
safeRun('autocardEffect', () => {
  parseOrRetire('autocardEffect', './ConfigPackage/export/autocardEffect.bytes', retirementMode, parseAutocardEffectConfig)
})
safeRun('autocardEffectIconDes', () => {
  parseAutocardEffectIconDesConfig(
    './ConfigPackage/export/autocardEffectIconDes.bytes',
  )
})
safeRun('autocardNature', () => {
  parseAutocardNatureConfig('./ConfigPackage/export/autocardNature.bytes')
})
safeRun('autocardPlayer', () => {
  parseAutocardPlayerConfig('./ConfigPackage/export/autocardPlayer.bytes')
})
safeRun('autoCardRecom', () => {
  parseOrRetire('autoCardRecom', './ConfigPackage/export/autoCardRecom.bytes', retirementMode, parseAutoCardRecomConfig)
})
safeRun('autocardRole', () => {
  parseAutocardRoleConfig('./ConfigPackage/export/autocardRole.bytes')
})
safeRun('autocardSeason', () => {
  parseAutocardSeasonConfig('./ConfigPackage/export/autocardSeason.bytes', layout)
})
safeRun('autocardSeasonEffect', () => {
  parseAutocardSeasonEffectConfig(
    './ConfigPackage/export/autocardSeasonEffect.bytes',
  )
})
safeRun('autocardSkin', () => {
  parseAutocardSkinConfig('./ConfigPackage/export/autocardSkin.bytes')
})
safeRun('new_se', () => {
  parseNewSeConfig('./ConfigPackage/export/new_se.bytes')
})
safeRun('pet_friends', () => {
  parsePetFriendsConfig('./ConfigPackage/export/pet_friends.bytes')
})
safeRun('pvp_achieve', () => {
  parsePvpAchieveConfig('./ConfigPackage/export/pvp_achieve.bytes')
})
safeRun('bossInfo', () =>
  parseBossInfoConfig('./ConfigPackage/export/bossInfo.bytes'),
)
safeRun('boxordinary', () =>
  parseBoxordinaryConfig('./ConfigPackage/export/boxordinary.bytes'),
)
safeRun('brave_guide', () =>
  parseBraveGuideConfig('./ConfigPackage/export/brave_guide.bytes'),
)
safeRun('brave_lv', () =>
  parseBraveLvConfig('./ConfigPackage/export/brave_lv.bytes'),
)
safeRun('brave_task', () =>
  parseBraveTaskConfig('./ConfigPackage/export/brave_task.bytes'),
)
safeRun('channel', () =>
  parseChannelConfig('./ConfigPackage/export/channel.bytes'),
)
safeRun('chapter', () =>
  parseChapterConfig('./ConfigPackage/export/chapter.bytes'),
)
safeRun('dailytask', () =>
  parseDailytaskConfig('./ConfigPackage/export/dailytask.bytes'),
)
safeRun('btl_condition', () =>
  parseBtlConditionConfig('./ConfigPackage/export/btl_condition.bytes'),
)
safeRun('dailytask_gift', () =>
  parseDailytaskGiftConfig('./ConfigPackage/export/dailytask_gift.bytes'),
)
safeRun('drinkcheckpoint', () =>
  parseDrinkcheckpointConfig('./ConfigPackage/export/drinkcheckpoint.bytes'),
)
safeRun('drinkrecipe', () =>
  parseDrinkrecipeConfig('./ConfigPackage/export/drinkrecipe.bytes'),
)
safeRun('dungeon_enter', () =>
  parseDungeonEnterConfig('./ConfigPackage/export/dungeon_enter.bytes'),
)
safeRun('emoji', () => parseEmojiConfig('./ConfigPackage/export/emoji.bytes'))
safeRun('eventSchedule', () =>
  parseEventScheduleConfig('./ConfigPackage/export/eventSchedule.bytes'),
)
safeRun('exchange_clt', () =>
  parseExchangeCltConfig('./ConfigPackage/export/exchange_clt.bytes'),
)
safeRun('ExplorationReward', () =>
  parseExplorationRewardConfig(
    './ConfigPackage/export/ExplorationReward.bytes',
  ),
)
safeRun('express_jump', () =>
  parseExpressJumpConfig('./ConfigPackage/export/express_jump.bytes'),
)
safeRun('furniture', () =>
  parseFurnitureConfig('./ConfigPackage/export/furniture.bytes'),
)
safeRun('globalNumber', () =>
  parseGlobalNumberConfig('./ConfigPackage/export/globalNumber.bytes'),
)
safeRun('globalStr', () =>
  parseGlobalStrConfig('./ConfigPackage/export/globalStr.bytes'),
)
safeRun('guidePetRecommend', () =>
  parseGuidePetRecommendConfig(
    './ConfigPackage/export/guidePetRecommend.bytes',
  ),
)
safeRun('handbook_ban', () =>
  parseHandbookBanConfig('./ConfigPackage/export/handbook_ban.bytes'),
)
safeRun('helper', () =>
  parseHelperConfig('./ConfigPackage/export/helper.bytes'),
)
safeRun('help_tips', () =>
  parseHelpTipsConfig('./ConfigPackage/export/help_tips.bytes'),
)
safeRun('jumptarget', () =>
  parseJumptargetConfig('./ConfigPackage/export/jumptarget.bytes'),
)
safeRun('LevelCondition', () =>
  parseLevelConditionConfig('./ConfigPackage/export/LevelCondition.bytes'),
)
safeRun('LoginGift', () =>
  parseLoginGiftConfig('./ConfigPackage/export/LoginGift.bytes'),
)
safeRun('mallrefresh', () =>
  parseMallrefreshConfig('./ConfigPackage/export/mallrefresh.bytes'),
)
safeRun('match_game', () =>
  parseMatchGameConfig('./ConfigPackage/export/match_game.bytes'),
)
safeRun('medaltask', () =>
  parseMedaltaskConfig('./ConfigPackage/export/medaltask.bytes'),
)
safeRun('mini_game', () =>
  parseMiniGameConfig('./ConfigPackage/export/mini_game.bytes'),
)
safeRun('monsterVideos', () =>
  parseMonsterVideosConfig('./ConfigPackage/export/monsterVideos.bytes'),
)
safeRun('monthpet', () =>
  parseMonthpetConfig('./ConfigPackage/export/monthpet.bytes'),
)
safeRun('mount_tail', () =>
  parseMountTailConfig('./ConfigPackage/export/mount_tail.bytes'),
)
safeRun('newBraveChallenge', () =>
  parseNewBraveChallengeConfig(
    './ConfigPackage/export/newBraveChallenge.bytes',
  ),
)
safeRun('newBraveLv', () =>
  parseNewBraveLvConfig('./ConfigPackage/export/newBraveLv.bytes'),
)
safeRun('newBraveTask', () =>
  parseNewBraveTaskConfig('./ConfigPackage/export/newBraveTask.bytes'),
)
safeRun('new_monster_level', () =>
  parseNewMonsterLevelConfig('./ConfigPackage/export/new_monster_level.bytes'),
)
safeRun('new_monster_level_bisaifu', () =>
  parseNewMonsterLevelBisaifuConfig(
    './ConfigPackage/export/new_monster_level_bisaifu.bytes',
  ),
)
safeRun('new_monster_level_temp', () =>
  parseNewMonsterLevelTempConfig(
    './ConfigPackage/export/new_monster_level_temp.bytes',
  ),
)
safeRun('NewSeerWelfare', () =>
  parseNewSeerWelfareConfig('./ConfigPackage/export/NewSeerWelfare.bytes'),
)
safeRun('newSetGame', () =>
  parseNewSetGameConfig('./ConfigPackage/export/newSetGame.bytes'),
)
safeRun('npc', () => parseNpcConfig('./ConfigPackage/export/npc.bytes'))
safeRun('Popup', () => parsePopupConfig('./ConfigPackage/export/Popup.bytes'))
safeRun('privateCostDiamondReward', () =>
  parsePrivateCostDiamondRewardConfig(
    './ConfigPackage/export/privateCostDiamondReward.bytes',
  ),
)
safeRun('privateShop', () =>
  parsePrivateShopConfig('./ConfigPackage/export/privateShop.bytes'),
)
safeRun('privateSign', () =>
  parsePrivateSignConfig('./ConfigPackage/export/privateSign.bytes'),
)
safeRun('privateTrainExtraReward', () =>
  parsePrivateTrainExtraRewardConfig(
    './ConfigPackage/export/privateTrainExtraReward.bytes',
  ),
)
safeRun('privateTrainTask', () =>
  parsePrivateTrainTaskConfig('./ConfigPackage/export/privateTrainTask.bytes'),
)
// PveBossBraveTower.bytes is already JSON (pre-parsed), skip binary parsing
safeRun('PveBossExperienceTraining', () =>
  parsePveBossExperienceTrainingConfig(
    './ConfigPackage/export/PveBossExperienceTraining.bytes',
  ),
)
safeRun('PveBossLearningTraining', () =>
  parsePveBossLearningTrainingConfig(
    './ConfigPackage/export/PveBossLearningTraining.bytes',
  ),
)
safeRun('pvp_expert_seasonrank', () =>
  parsePvpExpertSeasonrankConfig(
    './ConfigPackage/export/pvp_expert_seasonrank.bytes',
    layout,
  ),
)
safeRun('pvp_honorpantheon', () =>
  parsePvpHonorpantheonConfig('./ConfigPackage/export/pvp_honorpantheon.bytes'),
)
safeRun('pvp_quizshop', () =>
  parsePvpQuizshopConfig('./ConfigPackage/export/pvp_quizshop.bytes'),
)
safeRun('pvp_quiztask', () =>
  parsePvpQuiztaskConfig('./ConfigPackage/export/pvp_quiztask.bytes'),
)
safeRun('pvp_race', () =>
  parsePvpRaceConfig('./ConfigPackage/export/pvp_race.bytes'),
)
safeRun('pvp_reward', () =>
  parsePvpRewardConfig('./ConfigPackage/export/pvp_reward.bytes'),
)
safeRun('pvp_shop', () =>
  parsePvpShopConfig('./ConfigPackage/export/pvp_shop.bytes'),
)
safeRun('pvp_shop_bisaifu', () =>
  parsePvpShopBisaifuConfig('./ConfigPackage/export/pvp_shop_bisaifu.bytes'),
)
safeRun('achievementbonus', () =>
  parseAchievementbonusConfig('./ConfigPackage/export/achievementbonus.bytes'),
)
safeRun('active_sort', () =>
  parseActiveSortConfig('./ConfigPackage/export/active_sort.bytes'),
)
safeRun('active_sort_bisaifu', () =>
  parseActiveSortBisaifuConfig(
    './ConfigPackage/export/active_sort_bisaifu.bytes',
  ),
)
safeRun('ActivityCenter', () =>
  parseActivityCenterConfig('./ConfigPackage/export/ActivityCenter.bytes'),
)
safeRun('ActivityCenter_bisaifu', () =>
  parseActivityCenterBisaifuConfig(
    './ConfigPackage/export/ActivityCenter_bisaifu.bytes',
  ),
)
safeRun('Activity_ShopConfig', () =>
  parseActivityShopConfigConfig(
    './ConfigPackage/export/Activity_ShopConfig.bytes',
  ),
)
safeRun('Activity_TaskConfig', () =>
  parseActivityTaskConfigConfig(
    './ConfigPackage/export/Activity_TaskConfig.bytes',
  ),
)
safeRun('Activity_TimeUpdateConfig', () =>
  parseActivityTimeUpdateConfig(
    './ConfigPackage/export/Activity_TimeUpdateConfig.bytes',
  ),
)
safeRun('AdastraActivityReward', () =>
  parseAdastraActivityRewardConfig(
    './ConfigPackage/export/AdastraActivityReward.bytes',
  ),
)
safeRun('AdAstraCondition', () =>
  parseAdAstraConditionConfig('./ConfigPackage/export/AdAstraCondition.bytes'),
)
safeRun('AdAstraGalaxy', () =>
  parseAdAstraGalaxyConfig('./ConfigPackage/export/AdAstraGalaxy.bytes'),
)
safeRun('AdAstraLevel', () =>
  parseAdAstraLevelConfig('./ConfigPackage/export/AdAstraLevel.bytes'),
)
safeRun('AdAstraStarAward', () =>
  parseAdAstraStarAwardConfig('./ConfigPackage/export/AdAstraStarAward.bytes'),
)
safeRun('AnniversaryVault', () =>
  parseAnniversaryVaultConfig('./ConfigPackage/export/AnniversaryVault.bytes'),
)
safeRun('archivesBook', () =>
  parseArchivesBookConfig('./ConfigPackage/export/archivesBook.bytes'),
)
safeRun('archivesStory', () =>
  parseArchivesStoryConfig('./ConfigPackage/export/archivesStory.bytes'),
)
safeRun('archivesStory_temp', () =>
  parseArchivesStoryTempConfig(
    './ConfigPackage/export/archivesStory_temp.bytes',
  ),
)
safeRun('aurumEndgameOptionsConfig', () =>
  parseAurumEndgameOptionsConfigConfig(
    './ConfigPackage/export/aurumEndgameOptionsConfig.bytes',
  ),
)
safeRun('autoCardbook', () =>
  parseOrRetire('autoCardbook', './ConfigPackage/export/autoCardbook.bytes', retirementMode, parseAutoCardbookConfig),
)
safeRun('autoCardBuffWiki', () => {
  const input = './ConfigPackage/export/autoCardBuffWiki.bytes'
  if (layout === '20261106181039' && retirementMode === 'parsed' && !existsSync(input)) {
    saveAsJson({ data: [] }, './json/autoCardBuffWiki.json')
    console.log('autoCardBuffWiki: source unavailable in verified historical bundle; legacy empty compatibility output, not extracted data')
  } else {
    parseAutoCardBuffWikiConfig(input)
  }
})
safeRun('autocardCV', () =>
  parseAutocardCVConfig('./ConfigPackage/export/autocardCV.bytes'),
)
safeRun('autocardScreen', () =>
  parseAutocardScreenConfig('./ConfigPackage/export/autocardScreen.bytes'),
)
safeRun('autocardShop', () =>
  parseAutocardShopConfig('./ConfigPackage/export/autocardShop.bytes'),
)
safeRun('autoCardVideo', () =>
  parseAutoCardVideoConfig('./ConfigPackage/export/autoCardVideo.bytes'),
)
safeRun('autoOpenPanel', () =>
  parseAutoOpenPanelConfig('./ConfigPackage/export/autoOpenPanel.bytes'),
)
safeRun('awakenbossbuff', () =>
  parseAwakenbossbuffConfig('./ConfigPackage/export/awakenbossbuff.bytes'),
)
safeRun('awakenbossconfig', () =>
  parseAwakenbossconfigConfig('./ConfigPackage/export/awakenbossconfig.bytes'),
)
safeRun('awakenbosslevel', () =>
  parseAwakenbosslevelConfig('./ConfigPackage/export/awakenbosslevel.bytes'),
)
safeRun('awakencondition', () =>
  parseAwakenconditionConfig('./ConfigPackage/export/awakencondition.bytes'),
)
safeRun('awakenlist', () =>
  parseAwakenlistConfig('./ConfigPackage/export/awakenlist.bytes'),
)
safeRun('badgeBattlePass_reward', () =>
  parseBadgeBattlePassRewardConfig(
    './ConfigPackage/export/badgeBattlePass_reward.bytes',
  ),
)
safeRun('badgeBattlePass_task', () =>
  parseBadgeBattlePassTaskConfig(
    './ConfigPackage/export/badgeBattlePass_task.bytes',
  ),
)
safeRun('bagTower_EquipEffect', () =>
  parseBagTowerEquipEffectConfig(
    './ConfigPackage/export/bagTower_EquipEffect.bytes',
  ),
)
safeRun('bagTower_EquipSynthesis', () =>
  parseBagTowerEquipSynthesisConfig(
    './ConfigPackage/export/bagTower_EquipSynthesis.bytes',
  ),
)
safeRun('bagTower_EquipUpgrade', () =>
  parseBagTowerEquipUpgradeConfig(
    './ConfigPackage/export/bagTower_EquipUpgrade.bytes',
  ),
)
safeRun('bagTower_Monster', () =>
  parseBagTowerMonsterConfig('./ConfigPackage/export/bagTower_Monster.bytes'),
)
safeRun('bagTower_PlaerExp', () =>
  parseBagTowerPlaerExpConfig('./ConfigPackage/export/bagTower_PlaerExp.bytes'),
)
safeRun('bagTower_Stage', () =>
  parseBagTowerStageConfig('./ConfigPackage/export/bagTower_Stage.bytes'),
)
safeRun('bagTower_StageFight', () =>
  parseBagTowerStageFightConfig(
    './ConfigPackage/export/bagTower_StageFight.bytes',
  ),
)
safeRun('bagTower_StageWave', () =>
  parseBagTowerStageWaveConfig(
    './ConfigPackage/export/bagTower_StageWave.bytes',
  ),
)
safeRun('banner', () =>
  parseBannerConfig('./ConfigPackage/export/banner.bytes'),
)
safeRun('banner_bisaifu', () =>
  parseBannerBisaifuConfig('./ConfigPackage/export/banner_bisaifu.bytes'),
)
safeRun('Wishpet', () =>
  parseWishpetConfig('./ConfigPackage/export/Wishpet.bytes'),
)
safeRun('Wishpart', () =>
  parseWishpartConfig('./ConfigPackage/export/Wishpart.bytes'),
)
safeRun('Wishskin', () =>
  parseWishskinConfig('./ConfigPackage/export/Wishskin.bytes'),
)
safeRun('Wishsuit', () =>
  parseWishsuitConfig('./ConfigPackage/export/Wishsuit.bytes'),
)
safeRun('WishMintmark', () =>
  parseWishMintmarkConfig('./ConfigPackage/export/WishMintmark.bytes'),
)

async function sendFeishuAlert() {
  if (failures.length > 0) {
    const message = `🚨 配置解析告警\n\n共 ${
      failures.length
    } 个配置解析失败:\n\n${failures
      .map((f, i) => `${i + 1}. ${f.name}\n   错误: ${f.error}`)
      .join('\n\n')}`
    await sendTextMessage(message)
    console.log('\n📢 已发送飞书告警')
  } else {
    console.log('\n✅ 所有配置解析成功，无需告警')
  }
}

if (failures.length > 0) {
  process.exitCode = 1
}

sendFeishuAlert()
