import { setIcon, setTooltip, Platform, Setting, FuzzySuggestModal, Menu, Modal } from 'obsidian';

/* The kit draws the settings page with Obsidian's own classes (it imports nothing itself). */
IcorKit.useObsidian({ Setting, Modal, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform });
