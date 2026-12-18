import { useEffect, useRef } from "react";

export function KakaoMap({ lat, lng, address, level = 3 }) {
    const mapBox = useRef(null);

    useEffect(() => {
        const container = mapBox.current;
        if (!container || !window.kakao?.maps) return;

        // autoload=false로 SDK를 불러온 경우 load()로 초기화
        window.kakao.maps.load(() => {
            const position = new window.kakao.maps.LatLng(lat, lng);
            const map = new window.kakao.maps.Map(container, {
                center: position,
                level,
            });
            const marker = new window.kakao.maps.Marker({ position });
            marker.setMap(map);
        });

        // 언마운트/재실행 시 지도 DOM 비우기
        return () => {
            container.innerHTML = "";
        };
    }, [lat, lng, level]);

    return (
        <figure>
            <div ref={mapBox} className="map-cover" style={{ width: "100%", height: "400px" }} />
            <figcaption>{address}</figcaption>
        </figure>
    );
}