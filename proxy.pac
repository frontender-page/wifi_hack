function FindProxyForURL(url, host) {
    // Приводим имя хоста к нижнему регистру и убираем точку в конце, если есть
    host = host.toLowerCase().replace(/\.$/, "");

    var proxy = "PROXY 192.168.3.26:8080";

    // Страница скачивания сертификата mitmproxy
    if (host === "mitm.it" || dnsDomainIs(host, ".mitm.it")) {
        return proxy;
    }

    // Целевой домен и все его поддомены (api.nz.ua, auth.nz.ua и т.д.)
    

    // Весь остальной интернет идёт напрямую без участия прокси
    return "DIRECT";
}
