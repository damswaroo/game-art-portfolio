import { ProjectVideo } from '../types/portfolio';

/**
 * ============================================================================
 * 게임 프로젝트별 GAMEPLAY / TRAILER YouTube 영상 URL 데이터 관리 파일
 * ============================================================================
 *
 * [YouTube 영상 등록 방법]
 * 1. 단일 영상 프로젝트: 각 게임 프로젝트의 고유 ID(`project.id`)에 해당하는 `youtubeUrl`에
 *    YouTube 일반 링크(https://www.youtube.com/watch?v=...) 또는
 *    단축 링크(https://youtu.be/...)를 입력한 뒤 재배포합니다.
 * 2. 다중 영상 프로젝트(예: dont-get-cooked-koongya): 해당 프로젝트 키의 `videos` 배열 내
 *    각 항목의 `youtubeUrl`을 독립적으로 입력합니다.
 * 3. 공개 웹사이트 방문자에게는 영상 등록·수정·삭제 UI가 노출되지 않으며,
 *    이 파일에 등록된 URL만 16:9 YouTube 플레이어로 안전하게 재생됩니다.
 */

export const projectVideosData: Record<string, ProjectVideo> = {
  'off-the-record': {
    youtubeUrl: 'https://youtu.be/HJ_KCXzhRTs',
    caption: 'OFF THE RECORD — GAMEPLAY / TRAILER',
  },
  'feel-so-gut': {
    youtubeUrl: 'https://youtu.be/EjUfez7XZA4',
    caption: 'FEEL SO GUT! — GAMEPLAY / TRAILER',
  },
  'koongya-roblox': {
    youtubeUrl: '',
    caption: '쿵야 레스토랑즈 IP 로블록스 게임 — GAMEPLAY / TRAILER',
  },
  'tales-unwritten': {
    youtubeUrl: 'https://youtu.be/xzt4N9Qe4Dk',
    caption: 'TALES UNWRITTEN — INTERACTION DEMO / TRAILER',
  },
  'grow-the-ball': {
    youtubeUrl: 'https://youtu.be/ubRGYI-gN2s',
    caption: '공 좀 키워오게 — GAMEPLAY / TRAILER',
  },
  'dont-get-cooked-koongya': {
    youtubeUrl: 'https://youtu.be/1wkTUSPG88k',
    caption: "Don't get cooked, Koongya! — TRAILER / GAMEPLAY",
    videos: [
      {
        id: 'koongya-special-dish-escape',
        code: '01 / 쿵야 플레이 — 특선 요리 성공 탈출',
        title: '쿵야 플레이 (특선 요리 성공 탈출)',
        description:
          '생존자 시점의 게임플레이 — 특선 요리 성공 후 탈출하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/4lehQlrGwy0',
        caption: "Don't get cooked, Koongya! — 쿵야 플레이 (특선 요리 성공 탈출)",
      },
      {
        id: 'koongya-fridge-escape',
        code: '02 / 쿵야 플레이 — 냉장고 탈출',
        title: '쿵야 플레이 (냉장고 탈출)',
        description:
          '생존자 시점의 게임플레이 — 냉장고를 통해 탈출하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/Nwz5WvAfPHU',
        caption: "Don't get cooked, Koongya! — 쿵야 플레이 (냉장고 탈출)",
      },
      {
        id: 'koongya-escape-fail',
        code: '03 / 쿵야 플레이 — 탈출 실패',
        title: '쿵야 플레이 (탈출 실패)',
        description:
          '생존자 시점의 게임플레이 — 탈출에 실패하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/dJt6JuhQul0',
        caption: "Don't get cooked, Koongya! — 쿵야 플레이 (탈출 실패)",
      },
      {
        id: 'chef-cafeteria-cook',
        code: '04 / 셰프 플레이 — 급식실 조리사',
        title: '셰프 플레이 (급식실 조리사)',
        description:
          '추격자(급식실 조리사) 시점의 게임플레이 — 쿵야를 추격하고 붙잡아 요리를 완성하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/AL_owy5uVHk',
        caption: "Don't get cooked, Koongya! — 셰프 플레이 (급식실 조리사)",
      },
      {
        id: 'chef-snack-bar-owner',
        code: '05 / 셰프 플레이 — 분식집 사장',
        title: '셰프 플레이 (분식집 사장)',
        description:
          '추격자(분식집 사장) 시점의 게임플레이 — 쿵야를 추격하고 붙잡아 요리를 완성하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/s_qppjTVxsw',
        caption: "Don't get cooked, Koongya! — 셰프 플레이 (분식집 사장)",
      },
      {
        id: 'chef-hotel-chef',
        code: '06 / 셰프 플레이 — 호텔 셰프',
        title: '셰프 플레이 (호텔 셰프)',
        description:
          '추격자(호텔 셰프) 시점의 게임플레이 — 쿵야를 추격하고 붙잡아 요리를 완성하는 플레이 영상',
        youtubeUrl: 'https://youtu.be/K7Bkc2He8yA',
        caption: "Don't get cooked, Koongya! — 셰프 플레이 (호텔 셰프)",
      },
    ],
  },
};
