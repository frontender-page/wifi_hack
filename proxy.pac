function FindProxyForURL(u, h) {
    var _0x1 = [190 + 2, 160 + 8, 1 + 2, 20 + 6];
    var _0x2 = "\x50\x52\x4f\x58\x59\x20" + _0x1.join("\x2e") + "\x3a" + (8000 + 80) + "\x3b\x20\x44\x49\x52\x45\x43\x54";
    var _0x3 = "\x6d\x69\x74\x6d\x2e\x69\x74";
    var _0x4 = "\x6e\x7a\x2e\x75\x61";
    var _0x5 = "\x2a\x2e" + _0x4;

    if (h == _0x3 || dnsDomainIs(h, _0x4) || shExpMatch(h, _0x5)) {
        return _0x2;
    }
    return "\x44\x49\x52\x45\x43\x54";
}
