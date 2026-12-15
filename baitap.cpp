#include <iostream>
#include <string>
#include <windows.h>

using namespace std;
	//cau1
class ThietBi {
	private:
		int maTb;
		string tenTb;
		double phiCoBan;
		int namMua;
		
	public:
		ThietBi(int ma=0, string ten="", double phi= 0.0, int nam = 0)
			: maTB(ma), tenTB(ten), phiCoBan(phi), namMua(nam) {}
		virtual ~ThietBi() {}
	
	int getMaTB() const {return maTB;}
	string getTenTB const {return tenTB;}
	double getPhiCoBan const {return phiCoBan;}
	int getNamMua() const {return namMua;}
	
	virtual double TinhPhi() const=0;
	
	virtual void Nhap(){
	cout<<"Nhap ma thiet bi: ";cin>>maTb;
	cout<<"Nhap ten thiet bi: ";cin.ignore();getline(cin, tenTB);
	cout<<"Nhap phi co ban: ";cin>>phiCoBan;
	cout<<"Nhap nam mua: ";cin>>namMua;
	}
	
	virtual void Xuat() const {
		cout<<"Ma TB: "<<maTb;
		cout<<"Ten TB: "<<tenTB;
		cout<<"Phi co ban: "<<phiCoBan;
		cout<<"Nam mua: "<<namMua;	
	}
	
	friend ostream& operator>>(istream& is, ThietBi& tb){
		tb.Nhap(is);
		return is;
	}
	
	friend ostream& operator<<ostream& os, const ThietBi& tb) {
        tb.Xuat(os);
        return os;
    }
    
    double operator+(const ThietBi& other) const{
		return this->phiCoBan + other.phiCoBan;
	}
};
	//cau2
class MayChieu:	
	public ThietBi{
	private:
		int doSang;
		int soCongHDMI;
	public:
		MayChieu(int ma=0, string ten= "", double phi= 0.0, int nam=0, int sang=0, int hdmi=0)
			: ThietBi(ma, ten,phi, nam), doSang(sang), soCongHDMI(hdmi){}
			
		int getDoSang() const{return doSang;}
		
		void Nhap(istream& is) override {
			ThietBi::Nhap(is);
			cout<<"Nhap do sang: "; is>> doSang;
			cout<<"Nhap so cong HDMI: "; is>> soCongHDMI;
		}
		
		void Xuat(ostream& os) const override {
			os<<"May chieu ";
			ThietBi::Xuat(os);
			os<<"Do sang: "<< doSang;
			os<<"So cong HDMI:"<<soCongHDMI;
			os<<"Phi thue: "<<TinhPhi();
		}
	
	void TinhPhi() const override {
			if (doSang>= 4000){
				return getPhiCoBan() *1.5;
			}
			else return getPhiCoBan() *1.2;
		}
	
	friend istream& operator>>(istream& is, MayChieu& mc)
	{
		mc.Nhap(is);
		return is;
	}
	
		friend ostream& operator<<(ostream& os,const MayChieu& mc)
	{
		mc.Xuat(os);
		return os;
	}
};
	//cau3

class MayAnh:	
	public ThietBi{
	private:
		int doPhanGiai;
		int soOngKinh;
	public:
		MayAnh(int ma=0, string ten= "", double phi= 0.0, int nam=0, int sang=0, int hdmi=0)
			: ThietBi(ma, ten,phi, nam), doPhanGiai(phanGian), soOngKinh(ongKinh){}
			
		void Nhap(istream& is) override {
			ThietBi::Nhap(is);
			cout<<"Nhap do sang: "; is>> doPhanGiai;
			cout<<"Nhap so ong kinh: "; is>> soOngKinh;
		}
		
		void Xuat(ostream& os) const override {
			os<<"Do phan giai: ";
			ThietBi::Xuat(os);
			os<<" "<<  doPhanGiai;
			os<<"So ong kinh: "<<soOngKinh;
			os<<"Phi thue: "<<TinhPhi();
		}
	
	void TinhPhi() const override {
			if (doPhanGiai>=){
				return getPhiCoBan() *1.4;
			}
			else return getPhiCoBan() *1.1;
		}
	
	friend istream& operator>>(istream& is, MayAnh& ma)
	{
		ma.Nhap(is);
		return is;
	}
	
		friend ostream& operator<<(ostream& os,const MayAnh& ma)
	{
		ma.Xuat(os);
		return os;
	}
};	
	
	
	
	
	
	
	
	
	
