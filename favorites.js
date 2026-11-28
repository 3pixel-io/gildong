(function () {
  const STORAGE_KEY = 'gildong_favorites_v1';

  const PLACES_DATA = {
    daegwallyeong: {
      id: 'daegwallyeong',
      name: '대관령생고기',
      type: '맛집',
      badge: '생고기 · 구이',
      area: '길동 먹자골목',
      desc: '지글지글 불판에 김치와 고기를 함께 구워 먹는 단골 많은 고깃집이에요.',
      localTip: '히든 메뉴 총각김치가 맛있음',
      address: '서울 강동구 양재대로111길 15 탑스위트 (길동 413-3)',
      mapUrl: 'https://place.map.kakao.com/16648785',
      detailUrl: 'food.html'
    },
    jangteo: {
      id: 'jangteo',
      name: '장터순대국',
      type: '맛집',
      badge: '순대국 · 국밥',
      area: '길동역 1번 출구',
      desc: '뽀얗고 진한 사골 육수에 고기를 넉넉하게 담아내요. 든든하게 채우기 좋아요.',
      address: '서울 강동구 양재대로 1453 (길동 413-46)',
      mapUrl: 'https://place.map.kakao.com/16819010',
      detailUrl: 'food.html'
    },
    gildongudong: {
      id: 'gildongudong',
      name: '길동우동',
      type: '맛집',
      badge: '우동 · 분식',
      area: '길동사거리',
      desc: '길동사거리에 있는 길동우동 본점이에요. 뜨끈한 우동과 김밥, 돈까스를 즐길 수 있어요.',
      address: '서울 강동구 천호대로 1135, 1층 (길동 459-2)',
      mapUrl: 'https://place.map.kakao.com/19660895',
      detailUrl: 'food.html'
    },
    bokjori: {
      id: 'bokjori',
      name: '복조리시장',
      type: '명소',
      badge: '전통시장',
      area: '길동역 도보 4분',
      desc: '천장 지붕이 설치되어 눈이나 비가 와도 우산 없이 편하게 둘러볼 수 있는 상설시장이에요.',
      address: '서울 강동구 천호대로187길 62 일대',
      mapUrl: 'https://place.map.kakao.com/26892635',
      detailUrl: 'places.html#card-bokjori'
    },
    lottetower: {
      id: 'lottetower',
      name: '롯데월드타워',
      type: '명소',
      badge: '랜드마크 · 전망대',
      area: '지하철 약 15~20분',
      desc: '천호역에서 8호선으로 갈아타면 잠실역에 바로 연결돼요. 서울스카이 전망대를 즐겨보세요.',
      address: '서울 송파구 올림픽로 300 (잠실역 지하 연결)',
      mapUrl: 'https://place.map.kakao.com/23444676',
      detailUrl: 'places.html#card-lottetower'
    },
    cheonho: {
      id: 'cheonho',
      name: '천호문구완구거리',
      type: '명소',
      badge: '특화거리',
      area: '천호역 1·2번 출구',
      desc: '천호역 바로 앞에 있는 도소매 문구 골목이에요. 학용품과 완구를 착한 가격에 구경할 수 있어요.',
      address: '서울 강동구 천호대로151길 일대',
      mapUrl: 'https://place.map.kakao.com/10852601',
      detailUrl: 'places.html#card-cheonho'
    }
  };

  function getFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => Boolean(PLACES_DATA[id])) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      // localStorage 사용 불가 환경 무시
    }
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id) {
    if (!PLACES_DATA[id]) return false;
    const current = getFavorites();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [...current, id];
    saveFavorites(next);
    syncUI();
    return !exists;
  }

  function clearFavorites() {
    saveFavorites([]);
    syncUI();
  }

  function updateButtonAppearance(btn, active, animate) {
    const svg = btn.querySelector('svg');
    btn.setAttribute('aria-pressed', String(active));
    btn.setAttribute('aria-label', active ? '즐겨찾기 해제' : '즐겨찾기 추가');

    if (active) {
      btn.classList.remove('text-[#8B95A1]', 'bg-[#F2F4F6]', 'hover:text-[#FF4B4B]', 'hover:bg-[#FFF0F0]');
      btn.classList.add('text-[#FF4B4B]', 'bg-[#FFF0F0]');
      if (svg) svg.setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('text-[#FF4B4B]', 'bg-[#FFF0F0]');
      btn.classList.add('text-[#8B95A1]', 'bg-[#F2F4F6]', 'hover:text-[#FF4B4B]', 'hover:bg-[#FFF0F0]');
      if (svg) svg.setAttribute('fill', 'none');
    }

    if (animate) {
      btn.classList.add('scale-110');
      setTimeout(() => btn.classList.remove('scale-110'), 180);
    }
  }

  function syncNavBadges(count) {
    document.querySelectorAll('.fav-nav-count').forEach((badge) => {
      badge.textContent = String(count);
      if (count > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });
  }

  function syncUI(animatedId) {
    const favs = getFavorites();
    document.querySelectorAll('.fav-btn').forEach((btn) => {
      const id = btn.dataset.placeId;
      updateButtonAppearance(btn, favs.includes(id), id === animatedId);
    });
    syncNavBadges(favs.length);
  }

  function bindHeartButtons(root = document) {
    root.querySelectorAll('.fav-btn').forEach((btn) => {
      if (btn.dataset.favBound === 'true') return;
      btn.dataset.favBound = 'true';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.dataset.placeId;
        toggleFavorite(id);
        syncUI(id);
        window.dispatchEvent(new CustomEvent('gildong:favorites-changed', {
          detail: { id, favorites: getFavorites() }
        }));
      });
    });
    syncUI();
  }

  window.GildongFavorites = {
    PLACES_DATA,
    getFavorites,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    bindHeartButtons,
    syncUI
  };

  document.addEventListener('DOMContentLoaded', () => bindHeartButtons(document));
  window.addEventListener('pageshow', () => syncUI());
})();
